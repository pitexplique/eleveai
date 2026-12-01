# manim/poste2/ordre-ancres-derivation.py
# L'ANCRE QUI REGARDE EN ARRIERE — serie « DERIVATION ET VARIATIONS » (01/12/2026).
#
# ⛔⛔ CE QU'IL EXISTE POUR ATTRAPER, et ce qu'aucun des six autres instruments ne voit.
# `ancres-derivation.py` verifie qu'une ancre EXISTE dans son clip, et il le dit
# lui-meme en finissant : « ⛔ Ce que ce controle NE dit pas : si l'ancre est au BON
# ENDROIT du clip ». Or il y a DEUX facons d'etre au mauvais endroit, et les deux ont
# ete payees le 01/12, le jour des WAV :
#
#   1. L'EXTRAIT EST AMBIGU. `au_mot` / `au_fin` prennent n = 1, donc la PREMIERE
#      occurrence. E3 `03-theoreme` : « c'est g » est dans le clip DEUX fois — pos 36
#      (« c'est g de f de x », la definition) et pos 545 (« Puis on met a la puissance
#      4 : c'est g », la decomposition). L'ancre visait la seconde, elle a pris la
#      premiere : la chaine de decomposition se posait a 4,13 s de clip alors que la
#      voix en etait a 30 s. Mesure du dry run : RETARD 26,07 s.
#   2. LES ANCRES SONT DANS LE DESORDRE DE LA VOIX. E7 `07b-reponse` posait le graphe
#      sur un mot de la position 210, puis la ligne d'algebre sur un mot de la 146.
#      Mesure : RETARD 4,48 s.
#
# ⛔⛔ ET POURQUOI PERSONNE NE LES VOYAIT : `au_pos` ne crie son RETARD que
# `if self._marques()` (der_ecrans.py:1100), et il n'y avait AUCUNE marque avant le
# 01/12. Les deux fautes etaient donc **structurellement invisibles** — exactement
# comme `AUDIT-AVANCE`, muet pour la meme raison (`tps[0]` vaut `_debut_voix` sans
# marques, et `t0` lui est toujours superieur). Le « 0 RETARD · 0 AUDIT-AVANCE » des
# tableaux d'avant les WAV etait DEUX FAUX TEMOINS, de la meme espece que `SERRE`.
#
# ⚠️⚠️ ET `AMBIGU`, LE GARDE DU SOCLE, NE COUVRE PAS CE CAS. Son seul `print` est dans
# `der_ecrans_short.py:216`, sur `au_mot` : donc RIEN sur les 8 paysages, et rien sur
# `au_fin` nulle part. Son zero dans la ligne du dry run ne regarde pas les paysages.
# ⛔ Ce fichier-ci ne corrige pas le socle : seize episodes y sont mesures et une
# correction de socle perime leurs seize journaux. Il MESURE, depuis l'exterieur.
#
# ⚠️ IL NE REMPLACE PAS LE DRY RUN. Lui seul connait la duree des animations, donc lui
# seul sait si un instant deja passe l'etait de 0,1 s ou de 26 s. Celui-ci dit OU
# chercher et le fait en une seconde, sans mettre un Manim en vol ; le dry run dit
# combien ca coute.
#
#   python -X utf8 manim/poste2/ordre-ancres-derivation.py
#   python -X utf8 manim/poste2/ordre-ancres-derivation.py --etalon
#       -> il doit CRIER sur les deux fautes reelles, refabriquees dans une copie hors
#          depot, et se TAIRE sur l'etat corrige. Un zero qu'on n'a pas vu rougir ne
#          vaut rien.

import ast
import importlib.util
import json
import shutil
import sys
import tempfile
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

RACINE = Path(__file__).resolve().parents[2]
SCENES = RACINE / "manim" / "scripts" / "terminale"
VOIX = RACINE / "manim" / "voix"

# ⭐ On IMPORTE le parseur de `ancres-derivation.py` au lieu de le recopier : les deux
# instruments doivent lire la meme chose. ⛔ Deux implementations divergent en silence —
# c'est la lecon n° 6 du § 10.8 de la note, payee sur le degagement de « C ».
# ⚠️ Le nom du fichier porte un tiret, donc pas d'`import` ordinaire possible.
_spec = importlib.util.spec_from_file_location(
    "ancres_derivation", Path(__file__).with_name("ancres-derivation.py"))
_anc = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_anc)
EPISODES = _anc.EPISODES
CLE_EN_PREMIER = _anc.CLE_EN_PREMIER
CLE_FIXE = _anc.CLE_FIXE
nom_voix_de = _anc.nom_voix_de


# =====================================================================================
# ⭐⭐ LES AMBIGUS LUS ET CLOS — ⛔ ET POURQUOI CETTE TABLE EXISTE
# =====================================================================================
# Un extrait ambigu est un CANDIDAT, pas un verdict : `n = 1` prend la premiere
# occurrence, et la premiere est parfois la bonne. Sans table, cet instrument sortait
# un echec sur un etat qu'on avait lu et declare sain -- et **un instrument toujours
# rouge ne se lit plus.** C'est le pendant du faux temoin : un temoin qui crie toujours
# acquitte aussi surement qu'un temoin qui se tait toujours.
#
# ⛔⛔ CE QUI EST EXIGE POUR ENTRER ICI, et c'est la seule chose qui rende la table
# honnete : la RAISON, ecrite, de pourquoi la premiere occurrence est la bonne. Pas
# « verifie », pas « OK » -- la phrase de la voix qui le prouve.
# ⚠️ Et l'ECART mesure sur les marques, parce qu'il dit ce qu'on risquait : c'est
# l'instant de la 2e occurrence moins celui de la 1re.
# ⭐ Les cinq ci-dessous ont ete lus un par un le 01/12/2026 (§ 13 / § 11.3 de
# `manim/REPRISE-derivation-terminale.md`). Le cas a +22,05 s est celui qui compte : un
# gros ecart n'est pas un defaut, et seule la lecture du texte le dit.
#
# ⛔ Une ambiguite qui n'est PAS ici fait toujours crier l'instrument. C'est tout
# l'interet : un sixieme cas se voit, parce que les cinq ne font plus de bruit.
LUS_ET_CLOS = {
    ("der_somme_produit_quotient", "03-theoreme", "de hauteur v"):
        "+3,11 s — 1re bonne : « bande de largeur u prime et de hauteur v »",
    ("der_somme_produit_quotient", "04b-reponse", "fois 1 sur x"):
        "+2,89 s — 1re bonne : « x au carre fois 1 sur x »",
    ("der_somme_produit_quotient", "09b-correction", "v prime vaut 1"):
        "+22,05 s — 1re bonne : elle tombe sur le PREMIER exercice "
        "(« u prime vaut 2 x, et v prime vaut 1 »), qui est celui que l'ecran affiche",
    ("der_composee_ecrire", "06-piege", "doit être positif ou nul"):
        "+3,00 s — 1re bonne : « L'interieur doit etre positif ou nul »",
    ("der_somme_produit_quotient_short", "01-image", "sa hauteur est v"):
        "+5,65 s — 1re bonne : « sa largeur est u prime, sa hauteur est v »",
}


def ancres_avec_n(arbre):
    """(clip, methode, ligne, genre, extrait, n) en ORDRE DE SOURCE, avec le n.

    ⚠️ Volontairement plus pauvre que `evenements()` de l'autre instrument : on ne
    reprend NI les ancres de boucle (leur ordre de source ne dit pas leur ordre
    d'execution) NI les ancres calculees (leur extrait n'est pas litteral). Le
    denominateur imprime est donc plus petit que les 478 de l'autre, et c'est dit.
    """
    out = []
    for fonc in [n for n in ast.walk(arbre) if isinstance(n, ast.FunctionDef)]:
        appels = [n for n in ast.walk(fonc)
                  if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)]
        appels.sort(key=lambda n: (n.lineno, n.col_offset))
        clip = None
        for n in appels:
            a = n.func.attr
            if a in CLE_EN_PREMIER and n.args and isinstance(n.args[0], ast.Constant):
                clip = n.args[0].value
            if a in CLE_FIXE:
                clip = CLE_FIXE[a]
            if (a in ("au_mot", "au_fin") and n.args
                    and isinstance(n.args[0], ast.Constant)
                    and isinstance(n.args[0].value, str)):
                nn = 1
                if len(n.args) > 1 and isinstance(n.args[1], ast.Constant):
                    nn = n.args[1].value
                for kw in n.keywords:
                    if kw.arg == "n" and isinstance(kw.value, ast.Constant):
                        nn = kw.value.value
                out.append((clip, fonc.name, n.lineno, a, n.args[0].value, nn))
    return out


def controler(dossier_scenes=SCENES, dossier_voix=VOIX, episodes=None, bavard=True):
    eps = episodes if episodes is not None else EPISODES
    n_lues = n_clips = 0
    amb, des, hors, clos = [], [], [], []
    for nom in eps:
        f = dossier_scenes / f"{nom}.py"
        if not f.exists():
            hors.append(f"{nom} : scene absente")
            continue
        arbre = ast.parse(f.read_text(encoding="utf-8"))
        voix = nom_voix_de(arbre)
        jv = dossier_voix / f"{voix}.json"
        if not jv.exists():
            hors.append(f"{nom} : voix {voix}.json absente")
            continue
        textes = json.loads(jv.read_text(encoding="utf-8"))
        par_clip = {}
        for clip, _meth, ligne, genre, extrait, nn in ancres_avec_n(arbre):
            if clip is None or clip not in textes:
                continue
            n_lues += 1
            t = textes[clip]
            occ = [i for i in range(len(t)) if t.startswith(extrait, i)]
            if not occ:
                continue              # l'autre instrument le dit deja, et mieux
            if len(occ) > 1 and nn == 1:
                # ⭐ un ambigu DECLARE lu et clos ne crie plus, mais il reste
                # COMPTE et affiche avec sa raison : un instrument dit tout ce
                # qu'il a vu, et ne cache pas ce qu'il a decide de taire.
                raison = LUS_ET_CLOS.get((nom, clip, extrait))
                if raison:
                    clos.append((nom, clip, ligne, genre, extrait, len(occ), raison))
                else:
                    amb.append((nom, clip, ligne, genre, extrait, len(occ), occ))
            i = occ[min(nn, len(occ)) - 1]
            # ⭐ `au_fin` attend la FIN de l'extrait, `au_mot` son DEBUT : la position
            # comparable n'est donc pas la meme pour les deux.
            pos = i + len(extrait) - 1 if genre == "au_fin" else i
            par_clip.setdefault(clip, []).append((ligne, genre, extrait, pos))
        for clip, L in par_clip.items():
            n_clips += 1
            L.sort()
            for (_l1, _g1, e1, p1), (_l2, g2, e2, p2) in zip(L, L[1:]):
                if p2 < p1:
                    des.append((nom, clip, _l2, g2, e2, p2, p1, e1))

    if bavard:
        print("=== LES ANCRES DANS L'ORDRE DE LA VOIX — serie de la derivation ===\n")
        print(f"EXAMINE : {n_lues} ancre(s) litterale(s) rattachee(s) a leur clip, sur "
              f"{n_clips} clip(s) de {len(eps)} episode(s).")
        print("          ⚠️ les ancres de BOUCLE et les ancres CALCULEES sont HORS de "
              "ce compte :")
        print("             leur ordre de source ne dit pas leur ordre d'execution.")
        for h in hors:
            print("  ⛔", h)
        if amb:
            print(f"\n⛔⛔ {len(amb)} EXTRAIT(S) AMBIGU(S) — l'ancre prend la PREMIERE "
                  "occurrence :")
            for nom, clip, ligne, genre, e, k, occ in amb:
                print(f"   {nom}:{ligne} {clip} {genre}(« {e[:44]} ») : {k} occurrences "
                      f"aux positions {occ[:5]} — n = 1, donc pos {occ[0]}")
        if des:
            print(f"\n⛔⛔ {len(des)} ANCRE(S) QUI REGARDE(NT) EN ARRIERE :")
            for nom, clip, ligne, genre, e, p2, p1, e1 in des:
                print(f"   {nom}:{ligne} {clip} {genre}(« {e[:34]} ») vise la position "
                      f"{p2}, apres une ancre deja a {p1} (« {e1[:26]} »)")
        if clos:
            print(f"\n✅ {len(clos)} ambigu(s) DECLARE(S) LUS ET CLOS — comptes, "
                  "affiches, et ils ne font plus crier :")
            for nom, clip, ligne, genre, e, kk, raison in clos:
                print(f"   {nom}:{ligne} {clip} {genre}(« {e[:34]} ») : "
                      f"{kk} occurrences")
                print(f"      → {raison}")
        # ⛔⛔ UNE DECLARATION QUI NE DESIGNE PLUS RIEN EST UNE LISTE TENUE A LA
        # MAIN A COTE D'UN REGISTRE, et ce projet a paye trois fois cette forme.
        # Si un extrait declare clos est reecrit, sa ligne devient un acquittement
        # qui ne regarde plus rien -- donc on le CRIE au lieu de le laisser dormir.
        vus_clos = {(n, c, e) for n, c, _l, _g, e, _k, _r in clos}
        orphelines = sorted(set(LUS_ET_CLOS) - vus_clos)
        if orphelines:
            print(f"\n⛔⛔ {len(orphelines)} DECLARATION(S) DE LUS_ET_CLOS QUI NE "
                  "DESIGNE(NT) PLUS AUCUNE ANCRE AMBIGUE :")
            for n, c, e in orphelines:
                print(f"   {n} {c} « {e[:40]} » — extrait reecrit, ou son "
                      "ambiguite a disparu.")
            print("   ⭐ Retire la ligne : un acquittement qui ne regarde rien "
                  "est un faux temoin.")
        if not amb and not des and not hors and not orphelines:
            print(f"\n✅ 0 ambigu NEUF et 0 ancre en arriere, sur {n_lues} "
                  f"ancres litterales et {n_clips} clips")
            print(f"   ({len(clos)} ambigu(s) declare(s) lus et clos, ci-dessus.)")
        elif amb or des or orphelines:
            print(f"\n⛔ {len(amb)} ambigu(s) NEUF(S) + {len(des)} en arriere + "
                  f"{len(orphelines)} declaration(s) orpheline(s), sur {n_lues} "
                  f"ancres ({len(clos)} declare(s) clos).")
    return len(amb), len(des), len(hors) + len(orphelines)


def etalon():
    """⛔⛔ UN ETALON QU'ON N'A PAS VU ROUGIR NE PROUVE RIEN. On refabrique les DEUX
    fautes reelles du 01/12 dans une copie des scenes, HORS du depot, on verifie que
    l'instrument les sort — puis qu'il se TAIT sur l'etat corrige."""
    print("=== ETALON : les deux fautes reelles du 01/12, refabriquees ===\n")
    banc = Path(tempfile.mkdtemp(prefix="etalon-ordre-der-"))
    ok = rate = 0
    try:
        s = banc / "s"
        s.mkdir()
        for nom in ("der_composee_ecrire", "der_optimisation"):
            shutil.copy(SCENES / f"{nom}.py", s / f"{nom}.py")

        # ── faute n° 1 : l'extrait ambigu de E3, tel qu'il etait (sans son n = 2)
        f = s / "der_composee_ecrire.py"
        avec_n = 'self.au_fin("c' + "'" + 'est g", 2)'
        sans_n = 'self.au_fin("c' + "'" + 'est g")'
        t = f.read_text(encoding="utf-8")
        assert avec_n in t, "E3 n'est plus dans l'etat corrige : etalon a revoir"
        f.write_text(t.replace(avec_n, sans_n), encoding="utf-8")
        # ⚠️ `>= 1` et non `>= 2` : depuis que `LUS_ET_CLOS` existe, le second ambigu de
        # E3 (`06-piege`, « doit etre positif ou nul ») est DECLARE clos et ne compte
        # plus comme neuf. Seul « c'est g », qui n'est pas declare, doit crier.
        # ⛔ Mon premier seuil etait 2, et il est devenu faux le jour ou j'ai pose la
        # table -- un etalon qui attend un compte ABSOLU est couple a l'etat de son
        # echantillon, et c'est la quatrieme fois de la journee.
        print("--- 1. l'extrait AMBIGU de E3, remis tel qu'il etait ---")
        if controler(s, VOIX, ["der_composee_ecrire"])[0] >= 1:
            ok += 1
            print("\n  ✅ vu rougir")
        else:
            rate += 1
            print("\n  ⛔ RESTE MUET sur une faute reelle — ne pas se fier a son zero")

        # ── faute n° 2 : les deux ancres de E7, remises dans le desordre
        f = s / "der_optimisation.py"
        a = '        self.au_fin("donne x égale 3")'
        b = ('        self.au_mot("la dérivée est négative avant 3 '
             'et positive après")')
        t = f.read_text(encoding="utf-8")
        assert a in t and b in t, "E7 n'est plus dans l'etat attendu : etalon a revoir"
        f.write_text(t.replace(a, "@@ECHANGE@@").replace(b, a)
                     .replace("@@ECHANGE@@", b), encoding="utf-8")
        print("\n--- 2. les deux ancres de E7, remises dans le desordre ---")
        if controler(s, VOIX, ["der_optimisation"])[1] >= 1:
            ok += 1
            print("\n  ✅ vu rougir")
        else:
            rate += 1
            print("\n  ⛔ RESTE MUET sur une faute reelle — ne pas se fier a son zero")

        # ── contre-epreuve : l'etat corrige ne porte plus d'ancre EN ARRIERE
        # ⛔⛔ ET MA PREMIERE VERSION DE CE CAS ETAIT FAUSSE, exactement de la facon
        # que la note ne cesse de nommer : elle exigeait que l'etat corrige soit MUET
        # sur TOUT. Or E3 porte encore un extrait ambigu reel (`06-piege`,
        # « doit etre positif ou nul », 2 occurrences) que je n'ai PAS corrige.
        # L'etalon rougissait donc, et c'etait l'instrument qui avait raison contre mon
        # attente. ⭐ Une contre-epreuve porte sur ce qu'on a CORRIGE — ici l'ORDRE —
        # pas sur tout ce que l'instrument sait dire.
        print("\n--- 3. CONTRE-EPREUVE : l'etat corrige n'a plus d'ancre EN ARRIERE ---")
        n_amb, n_des, _ = controler(SCENES, VOIX,
                                    ["der_composee_ecrire", "der_optimisation"])
        if n_des == 0:
            ok += 1
            print(f"\n  ✅ 0 ancre en arriere sur l'etat corrige "
                  f"({n_amb} ambigu(s) NEUF(S) ; les declares clos ne comptent pas)")
        else:
            rate += 1
            print("\n  ⛔ il voit encore une ancre en arriere : la correction n'a "
                  "pas pris")

        # ── 4. la TABLE elle-meme doit etre surveillee
        # ⛔⛔ UNE TABLE D'ACQUITTEMENT EST UNE LISTE TENUE A LA MAIN A COTE D'UN
        # REGISTRE : si un extrait declare clos est reecrit, sa ligne acquitte une
        # ancre qui n'existe plus. Ce projet a paye TROIS fois cette forme, donc la
        # garde contre l'orpheline doit etre vue crier comme les autres.
        print("\n--- 4. une DECLARATION ORPHELINE doit faire crier ---")
        garde = dict(LUS_ET_CLOS)
        LUS_ET_CLOS[("der_composee_ecrire", "03-theoreme",
                     "un extrait qui n'existe nulle part")] = "ligne de test"
        try:
            n_amb, n_des, n_hors = controler(SCENES, VOIX, ["der_composee_ecrire"])
            if n_hors >= 1:
                ok += 1
                print("\n  ✅ vu rougir sur une declaration qui ne designe plus rien")
            else:
                rate += 1
                print("\n  ⛔ RESTE MUET : un acquittement orphelin dormirait")
        finally:
            LUS_ET_CLOS.clear()
            LUS_ET_CLOS.update(garde)

        print("\n--- 5. CONTRE-EPREUVE : la table remise, il se tait ---")
        n_amb, n_des, n_hors = controler(SCENES, VOIX, None)
        if (n_amb, n_des, n_hors) == (0, 0, 0):
            ok += 1
            print("\n  ✅ 0 ambigu neuf, 0 en arriere, 0 orpheline sur les 16")
        else:
            rate += 1
            print(f"\n  ⛔ il crie sur l'etat courant : {n_amb} neuf(s), {n_des} en "
                  f"arriere, {n_hors} orpheline(s)/absente(s)")
    finally:
        shutil.rmtree(banc, ignore_errors=True)
    print(f"\n{ok} cas au vert sur {ok + rate}.")
    if rate:
        print("⛔ L'ETALON NE PASSE PAS : ne pas se fier au zero de cet instrument.")
    return 0 if rate == 0 else 1


if __name__ == "__main__":
    if "--etalon" in sys.argv:
        sys.exit(etalon())
    _a, _d, _h = controler()
    sys.exit(1 if (_a or _d or _h) else 0)
