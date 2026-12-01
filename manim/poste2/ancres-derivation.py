# -*- coding: utf-8 -*-
# manim/poste2/ancres-derivation.py
#
# CHAQUE ANCRE `au_mot` / `au_fin` EXISTE-T-ELLE DANS LE CLIP QU'ELLE VISE ?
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
# AVANT elle, dans la meme methode. C'est exactement la facon dont les 16 episodes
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
#   python -X utf8 manim/poste2/ancres-derivation.py
#   python -X utf8 manim/poste2/ancres-derivation.py --etalon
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
EPISODES = ["der_formules", "der_somme_produit_quotient", "der_composee_ecrire",
            "der_composee", "der_variation", "der_tangente", "der_optimisation",
            "der_defi",
            "der_formules_short", "der_somme_produit_quotient_short",
            "der_composee_ecrire_short", "der_composee_short", "der_variation_short",
            "der_tangente_short", "der_optimisation_short", "der_defi_short"]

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
    cas, src = [], SCENES / "der_formules.py"
    if not src.exists():
        print("ETALON impossible : der_formules.py absent")
        return 1
    texte = src.read_text(encoding="utf-8")
    with tempfile.TemporaryDirectory() as tmp:
        t = Path(tmp)

        def essai(nom, source, juge):
            (t / "der_formules.py").write_text(source, encoding="utf-8")
            vus, na, ne, al = controler(t, VOIX, ["der_formules"], bavard=False)
            cas.append((nom, juge(al, na, ne)))

        essai("une ancre absente de toute voix",
              texte.replace('self.dire("00-garde")',
                            'self.dire("00-garde")\n        '
                            'self.au_mot("cette phrase n\'est dans aucune voix")', 1),
              lambda al, na, ne: any("AUCUN clip" in x for x in al))
        essai("une ancre qui vise le MAUVAIS clip",
              texte.replace('self.dire("00-garde")',
                            'self.dire("00-garde")\n        '
                            'self.au_mot("voici le jeu de clés")', 1),
              lambda al, na, ne: any("present dans 03-theoreme" in x for x in al))
        essai("une voix introuvable",
              texte.replace('nom_voix = "terminale-der-formules"',
                            'nom_voix = "terminale-der-nexiste-pas"', 1),
              lambda al, na, ne: any("introuvable" in x for x in al))
        essai("une ancre de BOUCLE fautive (le patron lignes = [(ecran, mot)])",
              texte.replace("La dérivée de x puissance n est n x puissance n moins 1",
                            "cette phrase de boucle n'est dans aucune voix", 1),
              lambda al, na, ne: any("boucle" in x and "AUCUN clip" in x for x in al))
        essai("une exigence de socle est bien comptee",
              texte, lambda al, na, ne: ne > 0)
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
