# -*- coding: utf-8 -*-
# manim/poste2/ancres-limites.py
#
# CHAQUE ANCRE `au_mot` / `au_fin` EXISTE-T-ELLE DANS LE CLIP QU'ELLE VISE ?
#
# =====================================================================================
# ⛔⛔ DE QUOI CET OUTIL EST RECOPIE, ET POURQUOI IL N'EST PAS PARTAGE
# Recopie de `manim/poste2/ancres-derivation.py`, qui sert les SEIZE episodes de la serie
# « derivation et variations » RENDUS EN HD LE 01/12/2026. La convention de terminale
# est de recopier, jamais de modifier l'outil d'une serie deja servie : un outil est
# lu a chaque mesure, et le changer changerait la lecture d'un etat deja rapporte.
# ⭐ Ce qui a change : la table des DOUZE, et surtout l'ETALON, qui FABRIQUE maintenant son
#   episode et sa voix au lieu d'emprunter un episode vivant (voir le bloc
#   au-dessus de `etalon()` : sans ca il serait « impossible » tant que la
#   serie n'a pas d'episode, c'est-a-dire pendant toute son ecriture).
# ⚠️ ET CE QUE SES CHIFFRES VALENT AUJOURD'HUI (01/12/2026) : la serie « limites de
# fonctions » n'a AUCUN episode, AUCUN WAV, AUCUN journal. Cet outil doit donc dire
# « 0 sur 12 » et non tomber, et ses zeros ne temoignent de RIEN tant que le
# denominateur est zero. ⛔ Devant un zero, lire d'abord SUR COMBIEN.
# =====================================================================================
#
# POURQUOI IL EXISTE
# Le socle LEVE deja une erreur sur une ancre absente -- c'est un bon garde-fou. Mais
# il la leve A L'EXECUTION, donc il en trouve UNE SEULE a la fois : on relance un
# rendu par ancre fautive, et on les decouvre en file indienne. Mesure sur E1 de
# cette serie : une majuscule oubliee (« la derivee de logarithme... » au lieu de
# « La derivee... ») a coute un dry run complet pour UNE faute.
# ⭐ Il ne remplace pas le garde-fou du socle : il le devance.
#
# ⭐⭐ ET IL FAIT UNE CHOSE QUE `ancres-logarithme.py` NE FAIT PAS, ET C'EST LA RAISON
# PRINCIPALE DE L'AVOIR REECRIT : celui-la colle TOUS les clips d'un episode en une
# seule chaine (`" ".join(voix.values())`) puis cherche l'ancre dedans. Une ancre
# ecrite dans le bon episode mais visant le MAUVAIS CLIP y passe donc inapercue --
# alors que le socle, lui, ne cherche que dans `self._texte_voix`, le clip COURANT, et
# leve. L'instrument etait donc plus permissif que le garde-fou qu'il devance, ce qui
# est le pire reglage possible : il rend un ✅ sur un rendu qui va echouer.
# ⭐ Ici l'ancre est rattachee a son clip : le dernier `dire` / `ouvrir` litteral vu
# AVANT elle, dans la meme methode. C'est exactement la facon dont les episodes
# sont ecrits -- une methode, un ou deux clips, le `dire` en tete.
#
# ⭐ ET IL VERIFIE AUSSI LES ANCRES DU SOCLE, celles qu'aucun episode n'ecrit :
#   · un clip passe a `q_tete` + `q_pause` doit porter « A : », « B : », « C : » et
#     « Mets pause » -- `q_montrer_choix` les cherche, et il LEVE sinon ;
#   · `page_abonnement` cherche « eleveai » et « abonne-toi » ;
#   · `fin_short` cherche « sur eleveai point fr » et « abonne-toi » ;
#   · `commentaire` cherche « en commentaire » -- ⛔⛔ c'est le defaut qui aurait fait
#     echouer LES SIX shorts de la serie du logarithme d'un coup (sa voix disait
#     « Dis-le en commentaire », le socle recopie cherchait « Reponds en commentaire »).
#
#   python -X utf8 manim/poste2/ancres-limites.py
#   python -X utf8 manim/poste2/ancres-limites.py --etalon
#
# ⛔ Il ne corrige rien. Il DIT, et il sort en code non nul.
# ⛔ CE QU'IL NE DIT PAS : si l'ancre est au BON ENDROIT du clip. Une ancre qui existe
#    mais tombe trop tot ou trop tard, c'est `AUDIT-AVANCE` / `AUDIT-TARD` au dry run.
import ast
import json
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
SCENES = RACINE / "manim" / "scripts" / "terminale"
VOIX = RACINE / "manim" / "voix"

# ⛔ Ecrit a la main : c'est la scene qui declare `nom_voix`, et on le relit sur elle
# plutot que de le deviner a partir du nom de fichier.
EPISODES = ["lim_reference",
            "lim_operations",
            "lim_infini",
            "lim_point",
            "lim_asymptote",
            "lim_defi",
            "lim_reference_short",
            "lim_operations_short",
            "lim_infini_short",
            "lim_point_short",
            "lim_asymptote_short",
            "lim_defi_short"]

OUVREURS = ("dire", "ouvrir")
# les appels de SOCLE qui portent leurs propres ancres, et ce qu'ils exigent du clip
EXIGENCES = {
    "q_pause": ["A : ", "B : ", "C : ", "Mets pause"],
    "page_abonnement": ["eleveai", "abonne-toi"],
    "fin_short": ["sur eleveai point fr", "abonne-toi"],
    "commentaire": ["en commentaire"],
}
# ces appels nomment leur clip dans leur PREMIER argument
CLE_EN_PREMIER = ("dire", "ouvrir", "commentaire")
# ces appels ont un clip FIXE, quel que soit l'appel
CLE_FIXE = {"page_abonnement": "11-abonne", "fin_short": "04-abonne",
            "page_finale": "10-finale"}


def _sans_accent(s):
    """Les ancres du socle sont comparees SANS accent : « eleveai » doit trouver
    « eleveai » comme « eleveai ». ⚠️ On ne le fait QUE pour les exigences de socle,
    jamais pour les ancres d'episode -- une ancre d'episode est comparee telle quelle,
    parce que c'est telle quelle que `str.find` la cherchera au rendu."""
    tbl = str.maketrans("aaaeeeeiioouuuc", "aaaeeeeiioouuuc")
    rempl = {"é": "e", "è": "e", "ê": "e", "ë": "e",
             "à": "a", "â": "a", "ä": "a", "î": "i",
             "ï": "i", "ô": "o", "ö": "o", "û": "u",
             "ù": "u", "ü": "u", "ç": "c"}
    return "".join(rempl.get(c, c) for c in s.translate(tbl)).lower()


def nom_voix_de(arbre):
    for n in ast.walk(arbre):
        if isinstance(n, ast.ClassDef):
            for st in n.body:
                if (isinstance(st, ast.Assign) and st.targets
                        and getattr(st.targets[0], "id", None) == "nom_voix"
                        and isinstance(st.value, ast.Constant)):
                    return st.value.value
    return None


def evenements(arbre):
    """(clip, methode, ligne, genre, texte) pour chaque ancre, RATTACHEE A SON CLIP.

    Le clip d'une ancre est le dernier `dire` / `ouvrir` litteral vu avant elle dans
    la MEME methode -- c'est ainsi que les episodes sont ecrits.
    ⚠️ Une ancre qui precede tout `dire` dans sa methode est rendue avec clip None :
    elle est signalee a part, parce qu'on ne sait pas la verifier.
    """
    ancres, exigences, calculees = [], [], []
    for fonc in [n for n in ast.walk(arbre) if isinstance(n, ast.FunctionDef)]:
        appels = []
        for n in ast.walk(fonc):
            if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute):
                appels.append(n)
        appels.sort(key=lambda n: (n.lineno, n.col_offset))
        clip = None
        for n in appels:
            a = n.func.attr
            if a in CLE_EN_PREMIER and n.args and isinstance(n.args[0], ast.Constant):
                clip = n.args[0].value
            if a in CLE_FIXE:
                clip = CLE_FIXE[a]
            if a in EXIGENCES:
                exigences.append((clip, fonc.name, n.lineno, a))
            if a in ("au_mot", "au_fin") and n.args:
                arg = n.args[0]
                if isinstance(arg, ast.Constant) and isinstance(arg.value, str):
                    ancres.append((clip, fonc.name, n.lineno, a, arg.value))
                else:
                    calculees.append((fonc.name, n.lineno, a, clip))
    # ⭐⭐ LES ANCRES D'UNE BOUCLE, ET C'EST LE TROU QUI A COUTE LE DRY RUN DE E1.
    # Le patron de la maison, repris de `ln_definition.py`, est :
    #     lignes = [("ce que l'ecran ecrit", "ce que la voix dit"), ...]
    #     for l, (_, mot) in zip(bloc, lignes):
    #         self.au_fin(mot)
    # L'ancre est alors un NOM, donc « calculee », donc non verifiee -- et c'est
    # exactement la forme de `03-theoreme` et de `08-rediger`, les deux ecrans les plus
    # charges d'un paysage. ⛔ Un instrument qui declare un angle mort la ou le texte
    # est le plus dense ne sert plus a rien : la faute de E1 (« La derivee » avec une
    # majuscule) etait dedans, et il a fallu un rendu complet pour UNE faute.
    # ⭐ On resout donc le cas, et SEULEMENT celui-la : une methode qui a une ancre
    # calculee ET une liste locale de couples de chaines litterales. Le SECOND membre
    # de chaque couple est l'extrait de voix -- c'est la convention du patron.
    # ⚠️ Si une methode a une ancre calculee SANS cette liste, elle reste signalee
    # comme non verifiable : on ne devine pas.
    for fonc in [n for n in ast.walk(arbre) if isinstance(n, ast.FunctionDef)]:
        calc_ici = [c for c in calculees if c[0] == fonc.name]
        if not calc_ici:
            continue
        couples = []
        for n in ast.walk(fonc):
            if not (isinstance(n, ast.Assign) and isinstance(n.value, ast.List)):
                continue
            for el in n.value.elts:
                if (isinstance(el, ast.Tuple) and len(el.elts) == 2
                        and all(isinstance(e, ast.Constant)
                                and isinstance(e.value, str) for e in el.elts)):
                    couples.append((n.lineno, el.elts[1].value))
        if not couples:
            continue
        clip = calc_ici[0][3]
        for ligne, extrait in couples:
            ancres.append((clip, fonc.name + " (boucle)", ligne, "au_fin", extrait))
        for c in calc_ici:
            calculees.remove(c)
    return ancres, exigences, calculees


def controler(dossier_scenes=SCENES, dossier_voix=VOIX, episodes=None, bavard=True):
    alarmes, n_ancres, n_exig, vus = [], 0, 0, 0
    for nom in (episodes or EPISODES):
        f = Path(dossier_scenes) / f"{nom}.py"
        if not f.exists():
            continue
        vus += 1
        arbre = ast.parse(f.read_text(encoding="utf-8"))
        cle = nom_voix_de(arbre)
        if cle is None:
            alarmes.append(f"{nom}.py : aucun `nom_voix` declare")
            continue
        jv = Path(dossier_voix) / f"{cle}.json"
        if not jv.exists():
            alarmes.append(f"{nom}.py : voix {cle}.json introuvable")
            continue
        voix = json.loads(jv.read_text(encoding="utf-8"))
        ancres, exigences, calculees = evenements(arbre)
        for clip, fonc, ligne, quoi, texte in ancres:
            n_ancres += 1
            if clip is None:
                alarmes.append(f"{nom}.py:{ligne}  {quoi}(« {texte[:40]} ») : "
                               f"aucun `dire` avant elle dans [{fonc}] -- "
                               "clip inconnu, NON VERIFIE")
                continue
            if clip not in voix:
                alarmes.append(f"{nom}.py:{ligne}  clip « {clip} » absent de "
                               f"{cle}.json  [{fonc}]")
                continue
            if texte not in voix[clip]:
                ailleurs = [k for k, v in voix.items() if texte in v]
                ou = (f"  (present dans {', '.join(ailleurs)})" if ailleurs
                      else "  (present dans AUCUN clip)")
                alarmes.append(f"{nom}.py:{ligne}  {quoi}(« {texte[:46]} ») ABSENT "
                               f"du clip « {clip} »{ou}  [{fonc}]")
        for clip, fonc, ligne, a in exigences:
            if clip is None or clip not in voix:
                alarmes.append(f"{nom}.py:{ligne}  {a}(...) : clip « {clip} » "
                               f"introuvable dans {cle}.json  [{fonc}]")
                continue
            t = _sans_accent(voix[clip])
            for attendu in EXIGENCES[a]:
                n_exig += 1
                if _sans_accent(attendu) not in t:
                    alarmes.append(f"{nom}.py:{ligne}  le socle ({a}) cherchera "
                                   f"« {attendu} » dans « {clip} » : ABSENT  [{fonc}]")
        if bavard:
            for fonc, ligne, quoi, _clip in calculees:
                print(f"  ⚠️ {nom}.py:{ligne} {quoi}(...) a un argument "
                      f"CALCULE : non verifiable ici [{fonc}]")
    return vus, n_ancres, n_exig, alarmes


def etalon():
    """⭐⭐ Une faute injectee doit sonner, et le fichier intact doit se taire.

    ⭐ Le 3e cas est celui que `ancres-logarithme.py` LAISSE PASSER : une ancre qui
    existe dans l'episode mais dans un AUTRE clip que celui qu'elle vise.
    """
    import tempfile
    cas = []
    # ⭐⭐⭐ L'ETALON FABRIQUE SON EPISODE ET SA VOIX, IL N'EN EMPRUNTE AUCUN — ET
    # C'EST LA DIFFERENCE DE FOND AVEC CELUI DONT IL EST RECOPIE.
    # `ancres-derivation.py` prenait pour fixture `der_formules.py` (un episode VIVANT
    # de sa serie, et c est la seule mention de cette serie ici). Deux consequences,
    # et les deux se sont produites :
    #   · le jour ou quelqu'un reecrit une phrase de cet episode, le cas « une ancre de
    #     BOUCLE fautive » cesse de tester quoi que ce soit, EN SILENCE : son
    #     `texte.replace(...)` ne remplace plus rien et le fichier part intact ;
    #   · et ici, l'etalon serait purement IMPOSSIBLE : la serie « limites » n'a aucun
    #     episode au 01/12. Il aurait imprime « ETALON impossible » et rendu 1 —
    #     c'est-a-dire qu'il n'aurait JAMAIS tourne de toute l'ecriture de la serie,
    #     exactement pendant les jours ou il sert.
    # ⛔⛔ LA REGLE (§ 14 de REPRISE-limites-terminale.md) : un etalon FABRIQUE sa
    # faute. Le test : « si quelqu'un repare le defaut sur lequel ce cas s'appuie, que
    # dit mon etalon ? » — « il reste vert » et « il devient rouge » sont tous les deux
    # mauvais ; « il ne peut pas etre repare, je le fabrique » est le bon.
    # ⚠️ Le prix : la fixture doit porter la FORME REELLE d'un episode de la maison —
    # `nom_voix`, un `dire` litteral par clip, une boucle `lignes = [(ecran, mot)]`, un
    # `q_pause`, un `page_abonnement`. Si cette forme change, c'est ICI qu'on la suit.
    EPISODE = '''from lim_ecrans import EcransLim


class LimEtalon(EcransLim):
    nom_voix = "terminale-lim-etalon"

    def garde(self):
        self.dire("00-garde")
        self.au_mot("une limite")

    def theoreme(self):
        self.dire("03-theoreme")
        lignes = [("f(x) tend vers 3", "f de x tend vers trois"),
                  ("quand x tend vers 2", "quand x tend vers deux")]
        for ecran, mot in lignes:
            self.au_fin(mot)

    def question(self):
        self.dire("04-question")
        self.q_pause(None, None, "04-question", 0.0, 1)

    def finale(self):
        self.page_abonnement()
'''
    VOIX_ETALON = {
        "00-garde": "Aujourd hui, une limite : ce qui arrive quand on s approche.",
        "03-theoreme": "f de x tend vers trois quand x tend vers deux, et c est tout.",
        "04-question": "A : trois. B : deux. C : rien. Mets pause, et choisis !",
        "11-abonne": "Entraine-toi sur eleveai point fr, et abonne-toi !",
    }
    texte = EPISODE
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)
        tv = t / "voix"
        tv.mkdir()
        (tv / "terminale-lim-etalon.json").write_text(
            json.dumps(VOIX_ETALON, ensure_ascii=False), encoding="utf-8")

        def essai(nom, source, juge):
            (t / "lim_etalon.py").write_text(source, encoding="utf-8")
            vus, na, ne, al = controler(t, tv, ["lim_etalon"], bavard=False)
            cas.append((nom, juge(al, na, ne)))

        # ⛔ Chaque `replace` est VERIFIE : un patch qui ne s'applique pas
        # rendrait la fixture intacte, et le cas passerait au vert sans rien tester.
        # C'est exactement ce qui arrive a un etalon dont la fixture a bouge.
        def muter(a, b):
            if a not in texte:
                raise AssertionError(
                    "fixture de l'etalon : %r a disparu — le cas qui s'appuie "
                    "dessus ne testerait PLUS RIEN" % (a[:60],))
            return texte.replace(a, b, 1)

        essai("une ancre absente de toute voix",
              muter('self.dire("00-garde")',
                    'self.dire("00-garde")\n        '
                    'self.au_mot("cette phrase n\'est dans aucune voix")'),
              lambda al, na, ne: any("AUCUN clip" in x for x in al))
        essai("une ancre qui vise le MAUVAIS clip",
              muter('self.dire("00-garde")',
                    'self.dire("00-garde")\n        '
                    'self.au_mot("tend vers trois")'),
              lambda al, na, ne: any("present dans 03-theoreme" in x for x in al))
        essai("une voix introuvable",
              muter('nom_voix = "terminale-lim-etalon"',
                    'nom_voix = "terminale-lim-nexiste-pas"'),
              lambda al, na, ne: any("introuvable" in x for x in al))
        essai("une ancre de BOUCLE fautive (le patron lignes = [(ecran, mot)])",
              muter("quand x tend vers deux",
                    "cette phrase de boucle n'est dans aucune voix"),
              lambda al, na, ne: any("boucle" in x and "AUCUN clip" in x for x in al))
        essai("une exigence de socle (q_pause, page_abonnement) est comptee",
              texte, lambda al, na, ne: ne > 0)
        essai("un clip de voix MANQUANT pour une exigence de socle",
              muter('self.page_abonnement()', 'self.fin_short()'),
              lambda al, na, ne: any("04-abonne" in x for x in al))
        essai("le fichier INTACT ne sonne pas",
              texte, lambda al, na, ne: not al and na > 0)
    muets = 0
    for nom, vu in cas:
        print(f"  {'ALARME' if vu else 'MUET  '}  {nom}")
        muets += 0 if vu else 1
    print()
    if muets:
        print(f"ETALON ECHOUE : {muets} cas sur {len(cas)}")
        return 1
    print(f"ETALON : {len(cas)} cas sur {len(cas)} -- l'instrument voit le mauvais "
          "clip, et il ne crie pas a tort.")
    return 0


def main():
    if "--etalon" in sys.argv:
        return etalon()
    vus, n_ancres, n_exig, alarmes = controler()
    # ⭐⭐ LE COMPTE AVANT LE VERDICT : un zero qui vient de n'avoir rien regarde est
    # pire qu'une alerte fausse, parce qu'il clot le sujet.
    print(f"{vus}/{len(EPISODES)} episode(s) lu(s) · {n_ancres} ancre(s) "
          f"au_mot/au_fin verifiee(s) DANS LEUR CLIP · {n_exig} ancre(s) de socle.")
    # ⛔⛔ ET DEVANT UN DENOMINATEUR NUL, ON NE CONCLUT PAS. « Toutes les ancres
    # existent » sur zero episode lu est un acquittement qui ne regarde rien -- la
    # forme exacte du faux temoin que ce projet a payee plusieurs fois. L'etat normal
    # au 01/12 est justement zero episode : le dire est donc la premiere chose a faire.
    if vus == 0:
        print("⛔ AUCUN EPISODE LU (0 sur %d) : il n'y a RIEN a conclure de ce zero."
              % len(EPISODES))
        print("   C'est l'etat NORMAL avant le premier episode ecrit.")
        return 0
    if alarmes:
        print(f"\n⛔ {len(alarmes)} FAUTE(S) :")
        for a in alarmes:
            print(f"  - {a}")
        print("\n⭐ Une ancre se RECOPIE depuis le JSON de voix, elle ne se "
              "retape pas : une majuscule suffit a la perdre.")
        return 1
    print("Toutes les ancres existent dans le clip qu'elles visent.")
    print("⛔ Ce que ce controle NE dit pas : si l'ancre est au BON ENDROIT du clip.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
