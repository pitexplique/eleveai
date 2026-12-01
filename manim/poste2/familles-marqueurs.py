#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
LES FAMILLES DE MARQUEURS, SERIE PAR SERIE — ce que le socle EMET, ce que la garde
LIT, et ce qui est tombe dans l'ecart.

⛔⛔ POURQUOI CET INSTRUMENT EXISTE
Le 01/12, la garde de la serie « derivation » comptait CINQ familles de marqueurs
quand le code en emettait QUATORZE. E2 portait sept marqueurs non lus, dont deux
RECOUVREMENT, dans un journal de 06:51 ; toute la journee l'etat de la serie a ete
annonce « 0 defaut », et la faute a traverse tous les rapports.
⭐ Et le meme trou existait chez les voisines, dans les deux sens :
  · des familles EMISES et jamais lues ;
  · ⛔ et pire, `SERRE` COMPTE par deux gardes et emis par aucun de leurs socles —
    un faux temoin, dont le zero acquittait sans avoir jamais rien regarde.

⭐⭐ LES TROIS REGLES QU'IL APPLIQUE, ET CHACUNE A ETE PAYEE
1. UN INSTRUMENT DIT COMBIEN IL A REGARDE. Chaque nombre sort avec son
   denominateur : n fichiers de source lus, n journaux lus. Un zero sans
   denominateur ne vaut rien -- c'est l'absence de ce compte qui a laisse le trou
   invisible une journee entiere.
2. ⛔ IL NE REPLIE JAMAIS SUR ZERO. Une source absente, un dossier de journaux vide,
   une garde introuvable : il le DIT et il compte le manquant. Le chef d'orchestre a
   rapporte « aucun marqueur » sur le logarithme parce que sa commande finissait par
   `| bc || echo 0` et que `bc` n'existe pas sur cette machine : la panne tombait dans
   le repli, qui imprimait 0. L'instrument n'avait pas compte zero, il n'avait RIEN
   compte. Un instrument doit echouer bruyamment, jamais rendre un resultat rassurant.
3. ⭐ IL NE PART PAS D'UNE LISTE DE FAMILLES POUR LIRE LES JOURNAUX. Il ramasse TOUT
   premier mot ancre en majuscules. Une liste ne peut pas voir ce qu'elle ignore --
   c'est exactement comme ca que six familles ont dormi dans les journaux.

⚠️ CE QU'IL NE FAIT PAS, et c'est voulu : il ne corrige RIEN et il ne rend AUCUN
Manim. Il lit des sources et des journaux deja ecrits. Les series voisines sont en
production ; la decision de toucher a l'une d'elles appartient au chef d'orchestre.

    python -X utf8 manim/poste2/familles-marqueurs.py
    python -X utf8 manim/poste2/familles-marqueurs.py --serie logarithme
    python -X utf8 manim/poste2/familles-marqueurs.py --etalon
"""
import re
import sys
import tempfile
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]

# ⭐ `canvas_proportion.py` porte BORD et les trois AUDIT : il est partage par TOUTES
# les series, donc il entre dans les sources de chacune.
COMMUN = ["manim/canvas_proportion.py"]

SERIES = {
    "derivation": {
        "garde": "manim/poste2/dry-derivation.sh",
        "journaux": "manim/poste2/dry-derivation",
        "sources": COMMUN + [
            "manim/scripts/terminale/der_ecrans.py",
            "manim/scripts/terminale/der_ecrans_short.py",
        ],
        "episodes": "manim/scripts/terminale/der_*.py",
    },
    "logarithme": {
        "garde": "manim/poste2/dry-logarithme.sh",
        "journaux": "manim/poste2/dry-logarithme",
        "sources": COMMUN + [
            "manim/scripts/terminale/ln_ecrans.py",
            "manim/scripts/terminale/ln_ecrans_short.py",
        ],
        "episodes": "manim/scripts/terminale/ln_*.py",
    },
    "sinus-cosinus": {
        "garde": "manim/poste2/dry-sinus-cosinus.sh",
        "journaux": "manim/poste2/dry-sinus-cosinus",
        "sources": COMMUN + [
            "manim/poste2/trigo_ecrans.py",
            "manim/poste2/trigo_ecrans_short.py",
        ],
        "episodes": "manim/scripts/terminale/trigo_*.py",
    },
    "tvi": {
        "garde": "manim/poste2/dry-tvi.sh",
        "journaux": "manim/poste2/dry-tvi",
        "sources": COMMUN + ["manim/poste2/analyse_ecrans.py"],
        "episodes": "manim/scripts/terminale/tvi_*.py",
    },
}

# ⭐ Les familles STRUCTURELLES comptent ce que la scene a produit, pas ce qui cloche :
# on les nomme pour ne pas les melanger aux signaux, mais on les compte quand meme.
STRUCTURELLES = {"ECRAN", "QUESTION", "MARQUES"}

# ⛔ Un marqueur de SIGNAL se declare ici avec sa lecture. « informatif » ne veut pas
# dire « sans importance » : il veut dire que le marqueur seul ne tranche pas, et
# qu'il faut lire ses nombres (k/n pour PLACE, l'essai pour VALEUR-AXE).
LECTURE = {
    "BORD":          "DEFAUT — un objet inscrit sort de la marge utile",
    "AUDIT-ABSENT":  "DEFAUT — un nombre a l'ecran que la voix ne dit JAMAIS",
    "RECOUVREMENT":  "DEFAUT — aucune place libre : le texte est pose PAR-DESSUS",
    "HORS-CADRE":    "DEFAUT — le dessin sort du cadre",
    "AMBIGU":        "DEFAUT — extrait present 2 fois : l'objet s'affiche en AVANCE",
    "BAS":           "DEFAUT — le bloc descend trop bas : il mordra Ti Margo",
    "SERRE":         "DEFAUT — une etiquette ne trouve aucune place libre",
    "HORS-FENETRE":  "A LIRE — la courbe sort du cadre, et c'est PARFOIS voulu",
    "RETARD":        "A LIRE — un repere regarde en arriere, ou une marque est perdue",
    "PLACE":         "A LIRE — lire k ET n : k/k = le placeur etait A BOUT",
    "VALEUR-AXE":    "A LIRE — lire l'essai : >= 3 ajoute « DE L AUTRE COTE DE L AXE »",
    "AUDIT-AVANCE":  "A LIRE — 0 sur un ecran d'exposition, VOULU sur une question",
    "AUDIT-TARD":    "informatif — un nombre ecrit apres son dernier dit",
}

RE_PRINT = re.compile(r'print\(\s*f?"([A-Z][A-Z-]{2,}) ')
RE_GREP = re.compile(r'grep\s+-c[a-zA-Z]*\s+"\^?([A-Z][A-Z-]{2,})')
# ⛔⛔ ET LA SECONDE FACON DE LIRE, SANS LAQUELLE CET INSTRUMENT REND UN FAUX POSITIF.
# Son etalon l'a attrape : il annoncait ONZE familles « non lues » sur la derivation,
# dont AUDIT-ABSENT, alors que cette garde-la est justement celle qui a ete elargie.
# La raison : une garde de l'ancien style nomme chaque famille dans un `grep -c "^X "`,
# la neuve les declare dans une TABLE et boucle dessus (`grep -cE "^$fam "`). Chercher
# les greps nommes ne voit donc RIEN de la table -- et un instrument qui ne voit pas
# comment on lit conclut qu'on ne lit pas.
# ⭐ C'est la meme faute que celle qu'il traque, retournee : au lieu d'un zero qui
# acquitte sans regarder, un cri qui accuse sans regarder. Les deux viennent d'avoir
# suppose la forme de ce qu'on mesure au lieu de la lire.
RE_TABLE = re.compile(r'^FAM_[A-Z_]+="([^"]*)"', re.M)
RE_LIGNE = re.compile(r'^([A-Z][A-Z-]{2,}) ')


def emises(cfg, rapport):
    """Les familles que le CODE de cette serie sait dire. ⛔ Avec le compte de
    fichiers lus : sans lui, un zero pourrait vouloir dire « rien trouve » comme
    « rien ouvert »."""
    trouvees, lus, absents = {}, 0, []
    chemins = [RACINE / s for s in cfg["sources"]]
    chemins += sorted(RACINE.glob(cfg["episodes"]))
    vus = set()
    for c in chemins:
        if c in vus:
            continue
        vus.add(c)
        if not c.exists():
            absents.append(str(c.relative_to(RACINE)))
            continue
        lus += 1
        for fam in RE_PRINT.findall(c.read_text(encoding="utf-8", errors="replace")):
            trouvees.setdefault(fam, []).append(c.name)
    if absents:
        rapport.append(f"⛔ {len(absents)} source(s) ABSENTE(S) : {', '.join(absents)}")
    return trouvees, lus


def lues(cfg, rapport):
    """Les familles que la GARDE de cette serie compte."""
    g = RACINE / cfg["garde"]
    if not g.exists():
        rapport.append(f"⛔ GARDE ABSENTE : {cfg['garde']} — rien n'a ete lu")
        return None
    txt = g.read_text(encoding="utf-8", errors="replace")
    vues = set(RE_GREP.findall(txt))
    for decl in RE_TABLE.findall(txt):
        # ⛔ `FAM_TOUTES="$FAM_DEFAUT $FAM_A_LIRE ..."` est une table de tables : ses
        # mots sont des REFERENCES, pas des familles. Les prendre pour des familles
        # inventait quatre faux temoins qui n'existent nulle part.
        vues.update(m for m in decl.split() if not m.startswith("$"))
    # ⚠️ « SANS » vient de `grep -c "SANS MARQUES"`, volontairement NON ancre parce que
    # la ligne du socle commence par un pictogramme. Ce n'est pas une famille ancree :
    # la compter comme telle en faisait un faux temoin a chaque serie.
    vues.discard("SANS")
    return vues


def journaux(cfg, rapport):
    """⭐ TOUT premier mot ancre en majuscules, sans partir d'une liste : une liste ne
    peut pas voir ce qu'elle ignore."""
    d = RACINE / cfg["journaux"]
    if not d.is_dir():
        rapport.append(f"⛔ DOSSIER DE JOURNAUX ABSENT : {cfg['journaux']}")
        return None, 0
    fichiers = sorted(d.glob("*.txt"))
    if not fichiers:
        rapport.append(f"⛔ AUCUN journal .txt dans {cfg['journaux']} — RIEN n'a ete lu")
        return None, 0
    compte = {}
    for f in fichiers:
        for ligne in f.read_text(encoding="utf-8", errors="replace").splitlines():
            m = RE_LIGNE.match(ligne)
            if m:
                compte.setdefault(m.group(1), []).append((f.name, ligne.rstrip()))
    return compte, len(fichiers)


def une_serie(nom, cfg):
    rapport = []
    print(f"\n{'=' * 78}\n### {nom.upper()}\n{'=' * 78}")
    em, n_src = emises(cfg, rapport)
    manque_source = any("ABSENTE" in r for r in rapport)
    lu = lues(cfg, rapport)
    jx, n_j = journaux(cfg, rapport)
    for r in rapport:
        print(r)
    # ⛔⛔ ET C'EST L'ETALON QUI A MANQUE CELUI-LA : l'instrument signalait
    # « 1 source ABSENTE » pour TVI, puis concluait « ✅ toutes les familles emises sont
    # lues » deux lignes plus bas. Un instrument qui nomme ce qu'il n'a pas lu et conclut
    # quand meme est pire qu'un instrument muet : il met un ✅ sur son propre aveu.
    if manque_source or lu is None or jx is None:
        print("⛔ MESURE INCOMPLETE — ⛔ ne lis aucun zero de cette serie.")
        return False

    sig_em = {f for f in em if f not in STRUCTURELLES}
    non_lues = sorted(sig_em - lu)
    fantomes = sorted(f for f in lu if f not in em and f not in STRUCTURELLES)

    print(f"  sources lues    : {n_src} fichier(s)")
    print(f"  journaux lus    : {n_j} fichier(s) .txt")
    print(f"  familles EMISES : {len(em)} dont {len(sig_em)} de signal"
          f" ({len(em) - len(sig_em)} structurelles)")
    print(f"  familles LUES par la garde : {len(sig_em & lu)} des {len(sig_em)} de signal")

    if non_lues:
        print(f"\n  ⛔⛔ {len(non_lues)} FAMILLE(S) EMISE(S) ET NON LUE(S) :")
        for f in non_lues:
            print(f"      {f:<14} {LECTURE.get(f, '?')}")
            print(f"      {'':<14} emise par : {', '.join(sorted(set(em[f])))}")
    else:
        print("\n  ✅ toutes les familles de signal emises sont lues.")

    if fantomes:
        print(f"\n  ⚠️ {len(fantomes)} FAUX TEMOIN(S) : comptee(s) par la garde,"
              f" emise(s) par AUCUNE source de cette serie —")
        for f in fantomes:
            print(f"      {f} : son zero n'acquitte RIEN. Le brancher, ou le retirer.")

    # ⛔ Ce qui est TOMBE dans l'ecart : le seul chiffre qui dise si le trou a coute.
    tombes = {f: v for f, v in (jx or {}).items() if f in non_lues}
    if tombes:
        n = sum(len(v) for v in tombes.values())
        print(f"\n  ⛔⛔ {n} MARQUEUR(S) TOMBE(S) DANS LE TROU, sur {n_j} journaux :")
        for f, v in sorted(tombes.items()):
            print(f"      — {f} x{len(v)}  [{LECTURE.get(f, '?')}]")
            for nom_f, ligne in v[:6]:
                print(f"          {nom_f}: {ligne[:104]}")
    elif non_lues:
        print(f"\n  ✅ mais RIEN n'est tombe dedans : 0 occurrence des {len(non_lues)}"
              f" famille(s) non lue(s), sur {n_j} journaux.")

    inconnues = sorted(f for f in (jx or {}) if f not in LECTURE and f not in STRUCTURELLES)
    if inconnues:
        print(f"\n  ⚠️ {len(inconnues)} famille(s) dans les journaux que CET instrument"
              f" ne sait pas lire : {', '.join(inconnues)}")
        print("      ⛔ Ajoute-les a LECTURE avant de conclure quoi que ce soit.")
    return True


def etalon():
    """⛔ Une garde qu'on n'a pas vue crier n'est pas une garde — et cela vaut pour
    celle-ci. On lui donne des etats fautifs fabriques, et on verifie qu'elle parle."""
    ok = rate = 0

    def cas(libelle, cfg, motif, present=True):
        nonlocal ok, rate
        import io, contextlib
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            une_serie("etalon", cfg)
        vu = motif in buf.getvalue()
        if vu == present:
            ok += 1
            print(f"  ✅ {libelle}")
        else:
            rate += 1
            print(f"  ⛔ {libelle} — motif « {motif} » {'absent' if present else 'present'}")

    base = SERIES["derivation"]
    print("--- l'instrument doit CRIER quand il ne peut pas mesurer ---")
    cas("source absente -> il le dit", {**base, "sources": ["manim/pas-la.py"]},
        "source(s) ABSENTE(S)")
    cas("garde absente -> il le dit", {**base, "garde": "manim/poste2/pas-la.sh"},
        "GARDE ABSENTE")
    cas("dossier de journaux absent -> il le dit", {**base, "journaux": "manim/pas-la"},
        "DOSSIER DE JOURNAUX ABSENT")
    cas("et il refuse de conclure", {**base, "journaux": "manim/pas-la"},
        "MESURE INCOMPLETE")
    cas("source absente -> il REFUSE de conclure (et non un ✅ sur son aveu)",
        {**base, "sources": ["manim/pas-la.py"]}, "MESURE INCOMPLETE")
    cas("source absente -> et aucun ✅ ne sort", {**base, "sources": ["manim/pas-la.py"]},
        "toutes les familles de signal emises sont lues", present=False)
    print("--- et il doit se TAIRE sur un etat sain ---")
    cas("derivation intacte -> aucune famille non lue", base,
        "FAMILLE(S) EMISE(S) ET NON LUE(S)", present=False)
    cas("derivation intacte -> il donne ses denominateurs", base, "journaux lus")
    print("--- et il doit VOIR un trou FABRIQUE, et nommer ce qui tombe dedans ---")
    # ⛔⛔ CES DEUX CAS PRENAIENT LE LOGARITHME POUR ECHANTILLON, et ils sont devenus
    # FAUX le 01/12 vers 13:30 : le trou du logarithme a ete BOUCHE (il lit maintenant
    # 9 familles de signal sur 9). L'etalon ne trouvait donc plus de trou, et il
    # accusait l'instrument. Mesure a 14:05 : « 8 cas au vert sur 10 » pendant que les
    # QUATRE series etaient a n/n -- donc un etalon au rouge sur un etat sain, ce qui
    # se lit comme « ne te fie pas a son zero ».
    # ⭐⭐ LA LECON, ET ELLE A DEJA ETE PAYEE DEUX FOIS LE MEME JOUR : un etalon qui
    # s'appuie sur l'etat d'une serie VIVANTE est couple a cet etat, et il rougit le
    # jour ou quelqu'un repare la chose qu'il prenait pour decor. Le meme accident a
    # frappe `etalon-dry-derivation.sh`, dont un cas attendait « AUDIT-AVANCE 1 » alors
    # que ce 1 n'etait qu'une base de zero due a l'absence de marques.
    # ⭐ Un etalon FABRIQUE sa faute. Ici : on copie la garde de la derivation HORS du
    # depot et on retire `AUDIT-AVANCE` de sa table. La famille reste emise par le code
    # ET presente dans les journaux (35 lignes au 01/12), donc le trou est reel et il a
    # un cout mesurable -- les deux cas ont de quoi se declencher.
    # ⚠️ On ne touche a AUCUNE garde du depot : la copie est dans un dossier temporaire
    # que `TemporaryDirectory` efface, et le `cfg` la designe par un chemin ABSOLU
    # (`RACINE / chemin_absolu` rend le chemin absolu, c'est la regle de pathlib).
    with tempfile.TemporaryDirectory(prefix="etalon-familles-") as tmp:
        src = RACINE / base["garde"]
        avant = 'FAM_A_LIRE="HORS-FENETRE RETARD PLACE AUDIT-AVANCE"'
        apres = 'FAM_A_LIRE="HORS-FENETRE RETARD PLACE"'
        t = src.read_text(encoding="utf-8", errors="replace")
        if avant not in t:
            # ⛔ On ne fait PAS semblant : si l'echantillon a change, l'etalon le dit
            # et compte deux echecs, au lieu de sauter les cas en silence.
            print(f"  ⛔ l'echantillon a change : la table FAM_A_LIRE de "
                  f"{base['garde']} ne porte plus AUDIT-AVANCE — ETALON A REVOIR")
            print("  ⛔ (les deux cas du trou fabrique n'ont PAS pu etre joues)")
            rate += 2
        else:
            borgne = Path(tmp) / "garde-borgne.sh"
            borgne.write_text(t.replace(avant, apres), encoding="utf-8")
            trou = {**base, "garde": str(borgne)}
            cas("garde rendue BORGNE -> il nomme la famille non lue", trou,
                "FAMILLE(S) EMISE(S) ET NON LUE(S)")
            cas("garde rendue BORGNE -> il sort ce qui est tombe dedans", trou,
                "MARQUEUR(S) TOMBE(S) DANS LE TROU")
            cas("garde rendue BORGNE -> et aucun ✅ ne sort", trou,
                "toutes les familles de signal emises sont lues", present=False)
    print(f"\nETALON : {ok} cas au vert sur {ok + rate}")
    if rate:
        print("⛔ L'ETALON NE PASSE PAS : ne pas se fier au n/n de cet instrument.")
    return 0 if rate == 0 else 1


if __name__ == "__main__":
    a = sys.argv[1:]
    if "--etalon" in a:
        sys.exit(etalon())
    cibles = SERIES
    if "--serie" in a:
        n = a[a.index("--serie") + 1]
        if n not in SERIES:
            print(f"⛔ serie inconnue : {n}. Connues : {', '.join(SERIES)}")
            sys.exit(2)
        cibles = {n: SERIES[n]}
    complet = all([une_serie(n, c) for n, c in cibles.items()])
    print(f"\n{'=' * 78}")
    print(f"EXAMINE : {len(cibles)} serie(s) sur les {len(SERIES)} connues.")
    print("⛔ Cet instrument ne corrige RIEN et ne rend aucun Manim : il lit des")
    print("   sources et des journaux deja ecrits.")
    sys.exit(0 if complet else 1)
