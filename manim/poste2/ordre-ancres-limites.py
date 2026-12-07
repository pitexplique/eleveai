# manim/poste2/ordre-ancres-limites.py
# L'ANCRE QUI REGARDE EN ARRIERE — serie « LIMITES DE FONCTIONS » (01/12/2026).
#
# =====================================================================================
# ⛔⛔ DE QUOI CET OUTIL EST RECOPIE, ET POURQUOI IL N'EST PAS PARTAGE
# Recopie de `manim/poste2/ordre-ancres-derivation.py`, qui sert les SEIZE episodes de la serie
# « derivation et variations » RENDUS EN HD LE 01/12/2026. La convention de terminale
# est de recopier, jamais de modifier l'outil d'une serie deja servie : un outil est
# lu a chaque mesure, et le changer changerait la lecture d'un etat deja rapporte.
# ⭐ Ce qui a change : la table `LUS_ET_CLOS` qui repart **VIDE** (voir le bloc qui la
#   porte : cinq declarations heritees auraient ete cinq acquittements
#   ORPHELINS, et l'instrument serait sorti rouge des le premier jour), la
#   distinction « pas encore ecrit » / « voix absente », et l'ETALON, qui
#   FABRIQUE maintenant ses episodes et sa voix.
# ⚠️ ET CE QUE SES CHIFFRES VALENT AUJOURD'HUI (01/12/2026) : la serie « limites de
# fonctions » n'a AUCUN episode, AUCUN WAV, AUCUN journal. Cet outil doit donc dire
# « 0 sur 12 » et non tomber, et ses zeros ne temoignent de RIEN tant que le
# denominateur est zero. ⛔ Devant un zero, lire d'abord SUR COMBIEN.
# =====================================================================================
#
# ⛔⛔ CE QU'IL EXISTE POUR ATTRAPER, et ce qu'aucun des six autres instruments ne voit.
# `ancres-limites.py` verifie qu'une ancre EXISTE dans son clip, et il le dit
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
# `if self._marques()` (lim_ecrans.py, dans `au_pos`), et il n'y a AUCUNE marque
# 01/12. Les deux fautes etaient donc **structurellement invisibles** — exactement
# comme `AUDIT-AVANCE`, muet pour la meme raison (`tps[0]` vaut `_debut_voix` sans
# marques, et `t0` lui est toujours superieur). Le « 0 RETARD · 0 AUDIT-AVANCE » des
# tableaux d'avant les WAV etait DEUX FAUX TEMOINS, de la meme espece que `SERRE`.
#
# ⚠️⚠️ ET `AMBIGU`, LE GARDE DU SOCLE, NE COUVRE PAS CE CAS. Son seul `print` est dans
# `lim_ecrans_short.py`, sur `au_mot` : donc RIEN sur les 6 paysages, et rien sur
# `au_fin` nulle part. Son zero dans la ligne du dry run ne regarde pas les paysages.
# ⛔ Ce fichier-ci ne corrige pas le socle : des qu'un episode y est mesure, une
# correction de socle perime sa planche. Il MESURE, depuis l'exterieur.
#
# ⚠️ IL NE REMPLACE PAS LE DRY RUN. Lui seul connait la duree des animations, donc lui
# seul sait si un instant deja passe l'etait de 0,1 s ou de 26 s. Celui-ci dit OU
# chercher et le fait en une seconde, sans mettre un Manim en vol ; le dry run dit
# combien ca coute.
#
#   python -X utf8 manim/poste2/ordre-ancres-limites.py
#   python -X utf8 manim/poste2/ordre-ancres-limites.py --etalon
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

# ⭐ On IMPORTE le parseur de `ancres-limites.py` au lieu de le recopier : les deux
# instruments doivent lire la meme chose. ⛔ Deux implementations divergent en silence —
# c'est la lecon n° 6 du § 10.8 de la note, payee sur le degagement de « C ».
# ⚠️ Le nom du fichier porte un tiret, donc pas d'`import` ordinaire possible.
_spec = importlib.util.spec_from_file_location(
    "ancres_limites", Path(__file__).with_name("ancres-limites.py"))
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
# ⛔⛔⛔ ET ELLE REPART **VIDE** POUR CETTE SERIE, C'EST UNE DECISION, PAS UN OUBLI.
# Les cinq declarations heritees de la serie VOISINE (« derivation et variations »,
# seule mention de cette serie ici) nommaient SES
# episodes (`der_somme_produit_quotient`, `der_composee_ecrire`...) et ses extraits de
# voix. Recopiees ici, elles auraient ete CINQ ACQUITTEMENTS ORPHELINS : chacun
# acquitte une ancre qui n'existe pas dans cette serie, donc chacun aurait fait crier
# la garde anti-orpheline du bas de `controler()` -- et l'instrument serait sorti
# ROUGE sur un etat parfaitement sain, des le premier jour. Un instrument toujours
# rouge ne se lit plus : c'est le pendant exact du faux temoin.
# ⭐ Elle se remplit UNE LIGNE A LA FOIS, et seulement apres avoir LU l'extrait dans
# le JSON de voix : la RAISON ecrite (la phrase de la voix qui prouve que la premiere
# occurrence est la bonne) et l'ECART mesure sur les marques. ⛔ Pas « verifie », pas
# « OK » -- la phrase.
LUS_ET_CLOS = {
    # (script, clip, extrait): "±x,xx s — 1re bonne : « la phrase de la voix »"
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
    amb, des, hors, clos, pas_ecrits = [], [], [], [], []
    for nom in eps:
        f = dossier_scenes / f"{nom}.py"
        if not f.exists():
            # ⛔⛔ « PAS ENCORE ECRIT » N'EST PAS UNE FAUTE, ET LES CONFONDRE REND CET
            # OUTIL TOUJOURS ROUGE. Au 01/12 les douze sont dans ce cas : compte dans
            # `hors`, chacun ferait monter le code de sortie a 1, douze fois, sur un
            # etat sain. On les compte a part, et le denominateur est dit.
            pas_ecrits.append(nom)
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
        print("=== LES ANCRES DANS L'ORDRE DE LA VOIX — serie des LIMITES ===\n")
        print(f"EXAMINE : {n_lues} ancre(s) litterale(s) rattachee(s) a leur clip, "
              f"sur {n_clips} clip(s) de {len(eps) - len(pas_ecrits)} episode(s) LUS, "
              f"sur {len(eps)} declare(s).")
        if pas_ecrits:
            print(f"          ⏳ {len(pas_ecrits)} episode(s) PAS ENCORE ECRIT(S) : "
                  f"{' '.join(pas_ecrits)}")
        if len(pas_ecrits) == len(eps):
            print("          ⛔ AUCUN EPISODE LU : il n'y a RIEN a conclure des zeros")
            print("             ci-dessous. C'est l'etat NORMAL avant le premier "
                  "episode ecrit.")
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
        if not amb and not des and not hors and not orphelines and n_lues:
            print(f"\n✅ 0 ambigu NEUF et 0 ancre en arriere, sur {n_lues} "
                  f"ancres litterales et {n_clips} clips")
            print(f"   ({len(clos)} ambigu(s) declare(s) lus et clos, ci-dessus.)")
        elif amb or des or orphelines:
            print(f"\n⛔ {len(amb)} ambigu(s) NEUF(S) + {len(des)} en arriere + "
                  f"{len(orphelines)} declaration(s) orpheline(s), sur {n_lues} "
                  f"ancres ({len(clos)} declare(s) clos).")
    return len(amb), len(des), len(hors) + len(orphelines)


def etalon():
    """⛔⛔ UN ETALON QU'ON N'A PAS VU ROUGIR NE PROUVE RIEN.

    ⭐⭐⭐ ET CELUI-CI FABRIQUE SES EPISODES, IL N'EN COPIE AUCUN — c'est la difference
    de fond avec celui dont il est recopie, qui prenait `der_composee_ecrire.py` et
    `der_optimisation.py`, deux episodes VIVANTS de sa serie, et qui portait deux
    `assert` du genre « E3 n'est plus dans l'etat corrige : etalon a revoir ». Ces
    deux assert disent tout : l'etalon savait qu'il etait couple, et il attendait
    qu'on repare son decor pour tomber.
    ⛔ Ici il serait, en plus, IMPOSSIBLE : la serie « limites » n'a aucun episode au
    01/12. Il n'aurait donc jamais tourne pendant toute l'ecriture de la serie —
    exactement les jours ou il sert.
    ⭐ La regle (§ 14) : un etalon FABRIQUE sa faute. « Si quelqu'un repare le defaut
    sur lequel ce cas s'appuie, que dit mon etalon ? » — ici : rien a reparer.
    ⚠️ Le prix, et il est reel : la fixture doit porter la FORME d'un episode de la
    maison (`nom_voix`, un `dire` litteral par clip, des `au_mot`/`au_fin`). Si cette
    forme change, c'est ICI qu'on la suit — et `ancres-limites.py --etalon`, qui
    fabrique la sienne de la meme facon, le dira en meme temps.
    """
    print("=== ETALON : les deux fautes, FABRIQUEES de bout en bout ===\n")
    banc = Path(tempfile.mkdtemp(prefix="etalon-ordre-lim-"))
    ok = rate = 0

    # ⭐ La voix est ECRITE ICI, donc les positions des occurrences sont CONNUES :
    # « tend vers 3 » parait deux fois dans `03-theoreme`, a 18 caracteres d'ecart.
    VOIX_ETALON = {
        "00-garde": "Aujourd hui, les limites.",
        "03-theoreme": "f tend vers 3 quand x grandit, et g tend vers 3 aussi, voila.",
        "04-question": "A : trois. B : deux. C : rien. Mets pause, et choisis !",
    }

    def fabriquer(dossier, corps):
        (dossier / "lim_etalon.py").write_text(
            "from lim_ecrans import EcransLim\n\n\n"
            "class LimEtalon(EcransLim):\n"
            '    nom_voix = "terminale-lim-etalon"\n\n' + corps,
            encoding="utf-8")

    try:
        s_ = banc / "s"
        v_ = banc / "v"
        s_.mkdir()
        v_.mkdir()
        (v_ / "terminale-lim-etalon.json").write_text(
            json.dumps(VOIX_ETALON, ensure_ascii=False), encoding="utf-8")

        # ── 1. un extrait AMBIGU (2 occurrences) pris avec n = 1
        print("--- 1. un extrait AMBIGU, pris avec n = 1 ---")
        fabriquer(s_, '    def theoreme(self):\n'
                      '        self.dire("03-theoreme")\n'
                      '        self.au_mot("tend vers 3")\n')
        n_amb, n_des, _ = controler(s_, v_, ["lim_etalon"])
        if n_amb >= 1:
            ok += 1
            print("\n  ✅ vu rougir")
        else:
            rate += 1
            print("\n  ⛔ RESTE MUET sur un extrait ambigu — ne pas se fier a son zero")

        # ── 2. le MEME extrait avec n = 2 : il ne doit plus crier
        print("\n--- 2. CONTRE-EPREUVE : le meme extrait avec n = 2 ---")
        fabriquer(s_, '    def theoreme(self):\n'
                      '        self.dire("03-theoreme")\n'
                      '        self.au_mot("tend vers 3", 2)\n')
        n_amb, n_des, _ = controler(s_, v_, ["lim_etalon"])
        if n_amb == 0:
            ok += 1
            print("\n  ✅ il se tait quand le n est pose")
        else:
            rate += 1
            print("\n  ⛔ il crie A TORT : un n = 2 leve l'ambiguite")

        # ── 3. deux ancres dans le DESORDRE
        print("\n--- 3. deux ancres remises dans le DESORDRE ---")
        fabriquer(s_, '    def theoreme(self):\n'
                      '        self.dire("03-theoreme")\n'
                      '        self.au_mot("g tend vers 3 aussi")\n'
                      '        self.au_mot("quand x grandit")\n')
        n_amb, n_des, _ = controler(s_, v_, ["lim_etalon"])
        if n_des >= 1:
            ok += 1
            print("\n  ✅ vu rougir")
        else:
            rate += 1
            print("\n  ⛔ RESTE MUET sur une ancre qui regarde en arriere")

        # ── 4. CONTRE-EPREUVE : les deux dans le BON ordre
        print("\n--- 4. CONTRE-EPREUVE : les deux dans le bon ordre ---")
        fabriquer(s_, '    def theoreme(self):\n'
                      '        self.dire("03-theoreme")\n'
                      '        self.au_mot("quand x grandit")\n'
                      '        self.au_mot("g tend vers 3 aussi")\n'
                      '        self.au_mot("voila")\n')
        n_amb, n_des, n_hors = controler(s_, v_, ["lim_etalon"])
        if (n_amb, n_des, n_hors) == (0, 0, 0):
            ok += 1
            print("\n  ✅ 0 ambigu, 0 en arriere, 0 orpheline")
        else:
            rate += 1
            print(f"\n  ⛔ il crie sur un etat sain : {n_amb} / {n_des} / {n_hors}")

        # ── 5. une DECLARATION ORPHELINE doit faire crier
        # ⛔⛔ UNE TABLE D'ACQUITTEMENT EST UNE LISTE TENUE A LA MAIN A COTE D'UN
        # REGISTRE : si un extrait declare clos est reecrit, sa ligne acquitte une
        # ancre qui n'existe plus. Ce projet a paye TROIS fois cette forme, donc la
        # garde contre l'orpheline doit etre vue crier comme les autres.
        # ⭐ Et elle compte DOUBLE ici : `LUS_ET_CLOS` repart VIDE pour cette serie,
        # donc c'est le seul endroit ou elle sera jamais exercee avant la premiere
        # declaration reelle.
        print("\n--- 5. une DECLARATION ORPHELINE doit faire crier ---")
        garde = dict(LUS_ET_CLOS)
        LUS_ET_CLOS[("lim_etalon", "03-theoreme",
                     "un extrait qui n'existe nulle part")] = "ligne de test"
        try:
            n_amb, n_des, n_hors = controler(s_, v_, ["lim_etalon"])
            if n_hors >= 1:
                ok += 1
                print("\n  ✅ vu rougir sur une declaration qui ne designe plus rien")
            else:
                rate += 1
                print("\n  ⛔ RESTE MUET : un acquittement orphelin dormirait")
        finally:
            LUS_ET_CLOS.clear()
            LUS_ET_CLOS.update(garde)

        # ── 6. et une declaration JUSTE doit faire TAIRE l'ambigu, sans le cacher
        print("\n--- 6. une declaration JUSTE tait l'ambigu, et l'AFFICHE quand meme ---")
        fabriquer(s_, '    def theoreme(self):\n'
                      '        self.dire("03-theoreme")\n'
                      '        self.au_mot("tend vers 3")\n')
        garde = dict(LUS_ET_CLOS)
        LUS_ET_CLOS[("lim_etalon", "03-theoreme", "tend vers 3")] = \
            "cas de test — 1re bonne : « f tend vers 3 quand x grandit »"
        try:
            n_amb, n_des, n_hors = controler(s_, v_, ["lim_etalon"])
            if (n_amb, n_des, n_hors) == (0, 0, 0):
                ok += 1
                print("\n  ✅ declare clos : il ne crie plus, et il l'affiche")
            else:
                rate += 1
                print(f"\n  ⛔ il crie encore malgre la declaration : {n_amb} ambigu(s)")
        finally:
            LUS_ET_CLOS.clear()
            LUS_ET_CLOS.update(garde)

        # ── 7. l'etat REEL de la serie : muet, et il dit sur combien
        print("\n--- 7. l'etat REEL de la serie (0 episode au 01/12) ---")
        n_amb, n_des, n_hors = controler(SCENES, VOIX, None)
        if (n_amb, n_des, n_hors) == (0, 0, 0):
            ok += 1
            print("\n  ✅ 0 ambigu, 0 en arriere, 0 orpheline — et le compte "
                  "d'episodes LUS est imprime ci-dessus")
        else:
            rate += 1
            print(f"\n  ⛔ il crie sur l'etat courant : {n_amb} neuf(s), {n_des} en "
                  f"arriere, {n_hors} orpheline(s)/absente(s)")
    finally:
        shutil.rmtree(banc, ignore_errors=True)
    print(f"\n{ok} cas au vert sur {ok + rate}.")
    if rate:
        print("⛔ L'ETALON NE PASSE PAS : ne pas se fier au zero de cet instrument.")
        return 1
    print("⭐ Et sa fixture est FABRIQUEE : aucun cas ne depend de l'etat d'un "
          "episode vivant.")
    return 0


if __name__ == "__main__":
    if "--etalon" in sys.argv:
        sys.exit(etalon())
    _a, _d, _h = controler()
    sys.exit(1 if (_a or _d or _h) else 0)
