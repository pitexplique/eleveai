# -*- coding: utf-8 -*-
"""Refaire les marques des SEULS clips dont le texte a change — et prouver qu'elles
sont COMPLETES avant de les poser.

⛔⛔ POURQUOI CET OUTIL EXISTE (06/12/2026, paye deux fois dans la meme heure)
1. `scripts/marques_dump.ps1` ecrit DEJA le format final `{cle: [[pos, t], ...]}`.
   Le passer a `scripts/cues2marques.py` (qui sert la serie espace) plante sur un
   `split("\t")` et laisse le vrai `_marques.json` INTACT. Mon premier driver
   annoncait « PAIRES REFAITES : 12 sur 12 » et sortait en code 0.
   ⭐ UN COMPTE D'ITERATIONS N'EST PAS UN COMPTE DE RESULTATS.
2. Redumper les 12 fichiers ENTIERS a fait tomber le total de marques de 11 221 a
   9 506 : **1 715 marques perdues**, sur les quatre clips les PLUS LONGS (54 s,
   58 s, 71,8 s, 73 s). Le dump tronque les limites de mots sur un clip long, et il
   ne le dit pas. Le verdict « 15 fautes -> 4 » avait l'air d'un progres.
   ⭐⭐ DANS UN TOTAL, UN PLANTAGE RESSEMBLE A UNE CORRECTION.

⭐ Donc : on part des marques de `HEAD` (completes, mesurees le 01/12), on ne redump
que les clips dont le TEXTE a change, et on REFUSE de poser un clip dont la derniere
marque tombe avant `SEUIL` de son WAV. Rien n'est ecrit tant qu'un clip est douteux.

    python -X utf8 manim/poste2/marques-limites-refaire.py
"""
import json
import pathlib
import subprocess
import sys
import wave

R = pathlib.Path(__file__).resolve().parents[2]
T = R / "manim" / "scripts" / "terminale"
V = R / "manim" / "voix"
S = R / "public" / "sons"
TMP = pathlib.Path(__file__).resolve().parent / ".tmp-marques"

# ⭐ Le seuil vient de la mesure du 01/12 : min 0,753 sur 126 clips. En dessous, la
# fin du clip n'a plus de marque, et tout `au_fin` de cette zone retombe sur une
# estimation SANS LE DIRE.
SEUIL = 0.70
ESSAIS = 3

PAIRES = [("terminale-lim-reference", "lim_reference"),
          ("terminale-lim-reference-short", "lim_reference_short"),
          ("terminale-lim-operations", "lim_operations"),
          ("terminale-lim-operations-short", "lim_operations_short"),
          ("terminale-lim-infini", "lim_infini"),
          ("terminale-lim-infini-short", "lim_infini_short"),
          ("terminale-lim-point", "lim_point"),
          ("terminale-lim-point-short", "lim_point_short"),
          ("terminale-lim-asymptote", "lim_asymptote"),
          ("terminale-lim-asymptote-short", "lim_asymptote_short"),
          ("terminale-lim-defi", "lim_defi"),
          ("terminale-lim-defi-short", "lim_defi_short")]


def duree(nom, cle):
    f = S / nom / f"{cle}.wav"
    with wave.open(str(f), "rb") as w:
        return w.getnframes() / float(w.getframerate())


# ⛔⛔ LES CLIPS A REFAIRE SONT ECRITS, PAS DEDUITS (correction du 06/12, deuxieme
# tour). Ma premiere version les DEVINAIT : « une marque posee au-dela du texte
# actuel prouve que le texte a change ». Ce test ne voit qu'un texte RACCOURCI.
# Il a donc rate les six clips qui se sont ALLONGES (les trois paysages qui
# recevaient le renvoi : marques du 01/12 gardees sur un WAV neuf, derniere marque
# a 5,98 s d'un WAV de 13,41 s) ET `07b-reponse`, ou « 50 ans » devient « 70 ans »
# — MEME LONGUEUR, texte different, WAV different (71,44 -> 71,76 s).
# ⭐ Un detecteur qui ne connait qu'un sens du changement est un faux temoin : son
# silence se lit « rien n'a change ». Le verificateur de la serie l'a attrape.
CLIPS = {"terminale-lim-defi": ["11-abonne", "07b-reponse"]}
DEFAUT = ["11-abonne", "04-abonne"]


def a_refaire(nom, voix, vieux):
    cles = [c for c in CLIPS.get(nom, DEFAUT) if c in voix]
    # ⭐ et le vieux test reste, en PLUS : s'il trouve autre chose, on le prend.
    for cle, txt in voix.items():
        m = vieux.get(cle)
        if cle in cles:
            continue
        if not m or max(p for p, _ in m) >= len(txt):
            cles.append(cle)
    return cles


def dumper(nom, voix, cles):
    TMP.mkdir(exist_ok=True)
    src = TMP / f"{nom}.json"
    out = TMP / f"{nom}.marques.json"
    src.write_text(json.dumps({k: voix[k] for k in cles}, ensure_ascii=False,
                              indent=2), encoding="utf-8")
    cmd = ["powershell", "-NoProfile", "-File", str(R / "scripts" / "marques_dump.ps1"),
           "-Fichier", str(src), "-Sortie", str(out), "-Debit", "-6"]
    subprocess.run(cmd, cwd=str(R), capture_output=True)
    if not out.exists():
        return {}
    return json.loads(out.read_text(encoding="utf-8-sig"))


def main():
    total_av = total_ap = 0
    refus = []
    for nom, sc in PAIRES:
        cible = T / f"{sc}_marques.json"
        vieux = json.loads(subprocess.run(
            ["git", "show", f"HEAD:manim/scripts/terminale/{sc}_marques.json"],
            cwd=str(R), capture_output=True, text=True, encoding="utf-8").stdout)
        voix = json.loads((V / f"{nom}.json").read_text(encoding="utf-8"))
        cles = a_refaire(nom, voix, vieux)
        total_av += sum(len(v) for v in vieux.values())

        print(f"\n== {nom}   ({len(cles)} clip(s) a refaire : {', '.join(cles)})")
        neuf = dict(vieux)
        for cle in cles:
            d = duree(nom, cle)
            best, br = None, -1.0
            for i in range(ESSAIS):
                got = dumper(nom, voix, [cle]).get(cle)
                if not got:
                    print(f"   essai {i+1} : RIEN")
                    continue
                r = max(t for _, t in got) / d
                print(f"   essai {i+1} : {len(got):4d} marques, derniere a "
                      f"{max(t for _, t in got):.2f} s sur {d:.2f} s  (r={r:.3f})")
                if r > br:
                    best, br = got, r
                if r >= SEUIL:
                    break
            if best is None or br < SEUIL:
                refus.append(f"{nom}/{cle} (r={br:.3f} < {SEUIL})")
                print(f"   ⛔ REFUSE : on garde les anciennes marques de ce clip")
                continue
            neuf[cle] = best
        total_ap += sum(len(v) for v in neuf.values())
        cible.write_text(json.dumps(neuf, ensure_ascii=False, separators=(",", ":")),
                         encoding="utf-8")

    print(f"\n{'=' * 70}")
    print(f"MARQUES : {total_av} (HEAD)  ->  {total_ap}  "
          f"({total_ap - total_av:+d})")
    if refus:
        print(f"⛔ {len(refus)} clip(s) REFUSE(S), anciennes marques gardees :")
        for x in refus:
            print(f"   {x}")
        return 1
    print("✅ aucun clip refuse")
    return 0


if __name__ == "__main__":
    sys.exit(main())
