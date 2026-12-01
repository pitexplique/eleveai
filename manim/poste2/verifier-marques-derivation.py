# manim/poste2/verifier-marques-derivation.py
# Les marques de la serie « DERIVATION ET VARIATIONS » contre leurs WAV (01/12/2026).
#
# ⛔ RECOPIE de `verifier-marques-ln.py` (serie EN PRODUCTION depuis le 01/12 : on ne
#   la touche pas, elle sert douze videos en ligne). Seuls changent : la liste des 16
#   episodes, les libelles, et le prefixe des noms courts.
# ⚠️ La famille fait ici 168 clips (8 paysages de 15 + 8 shorts de 6), contre 126.
#
# ⛔⛔ CE QU'IL EXISTE POUR ATTRAPER, et que RIEN d'autre n'attrape : un DEBIT different
# entre `generer-voix.ps1` (defaut -18) et `marques_dump.ps1` (defaut -10). Les marques
# datent alors une AUTRE voix que le WAV : tous les `au_mot` et `au_fin` glissent, le dry
# run ne dit rien (il lit les marques, qui sont coherentes entre elles), l'audit ne dit
# rien, et la planche ne dit rien non plus puisqu'elle montre la DERNIERE image de chaque
# ecran. Le defaut ne se voit qu'en regardant la video en entier, a l'oreille.
#
# ⭐⭐ LA MESURE QUI LE REND VISIBLE : le dernier mot d'un clip est marque tout pres de
# la fin du WAV. Le rapport
#       r = (instant de la derniere marque) / (duree du WAV)
# est donc stable et proche de 1 pour toute la famille. Un debit plus lent a l'etape des
# marques allonge les instants sans allonger le WAV -> r depasse 1 ; un debit plus rapide
# les tasse -> r s'ecroule. ⛔ Et le signe le plus fort est r > 1 : une marque POSTERIEURE
# a la fin de son propre WAV est impossible, quoi qu'on raconte.
#
# ⚠️ Un rapport ne suffit pas tout seul : un clip qui finit par un silence (un point, une
# respiration) a un r naturellement plus bas. On mesure donc la FAMILLE (126 clips) et on
# regarde l'etalement, pas un clip isole.
#
#   python -X utf8 manim/poste2/verifier-marques-derivation.py
#   python -X utf8 manim/poste2/verifier-marques-derivation.py --detail
#   python -X utf8 manim/poste2/verifier-marques-derivation.py --etalonner <marques.json> <voix>
#       -> l'instrument doit CRIER sur des marques prises a un autre debit. Un zero ne
#          vaut rien si on n'a jamais vu l'instrument crier.
#
# ⭐⭐⭐ ET IL FAUT ETALONNER A -18, PAS A -10 : LE MOTEUR QUANTIFIE LE DEBIT (mesure le
# 01/12/2026, 7 syntheses du MEME clip de 505 caracteres par generer-voix.ps1) :
#
#       -Debit  -6  -8  -10  -12  -14  |  -16  -18
#       WAV     37,770 s (les cinq)    |  42,168 s (les deux)
#
# Il y a donc des PALIERS, et une frontiere entre -14 et -16. Trois consequences, et
# la troisieme est un piege d'etalonnage :
#   1. ⭐ L'accident le PLUS probable -- oublier `-Debit -6` sur `marques_dump.ps1`, qui
#      retombe sur son defaut -10 -- ne desynchronise RIEN : -10 et -6 sont le meme
#      palier, donc la meme voix. Mesure : les marques a -6 et a -10 de `der_defi` ont
#      le MEME md5 (620aa5a3...), aux 1 543 marques pres.
#   2. ⛔ L'accident qui FAIT MAL est l'autre : oublier `-Debit -6` sur
#      `generer-voix.ps1`, qui retombe sur -18 -- de l'autre cote de la frontiere. Le
#      WAV s'allonge de 11,6 % sans que les marques bougent.
#   3. ⛔⛔ DONC un etalon fabrique a -10 laisse l'instrument MUET (mesure : 0 cri sur
#      21 clips de deux episodes) et on en conclurait a tort qu'il est endormi. Il n'y
#      avait rien a voir. ⭐ Etalonner a -18 (ou a +25) : vu crier les deux fois.
#
# ⚠️ Et la regle « -Debit -6 aux deux etapes » reste entiere : elle ne devient pas
# facultative parce que deux valeurs partagent un palier. Elle est juste MOINS fragile
# qu'on ne croyait d'un cote, et aussi fragile qu'annonce de l'autre.

import hashlib
import json
import sys
import wave
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

RACINE = Path(__file__).resolve().parents[2]
VOIX = RACINE / "manim" / "voix"
SONS = RACINE / "public" / "sons"
SCENES = RACINE / "manim" / "scripts" / "terminale"

# voix -> script Manim (donc nom du fichier de marques)
EPISODES = [
    ("terminale-der-formules", "der_formules", 15),
    ("terminale-der-somme-produit-quotient", "der_somme_produit_quotient", 15),
    ("terminale-der-composee-ecrire", "der_composee_ecrire", 15),
    ("terminale-der-composee", "der_composee", 15),
    ("terminale-der-variation", "der_variation", 15),
    ("terminale-der-tangente", "der_tangente", 15),
    ("terminale-der-optimisation", "der_optimisation", 15),
    ("terminale-der-defi", "der_defi", 15),
    ("terminale-der-formules-short", "der_formules_short", 6),
    ("terminale-der-somme-produit-quotient-short", "der_somme_produit_quotient_short", 6),
    ("terminale-der-composee-ecrire-short", "der_composee_ecrire_short", 6),
    ("terminale-der-composee-short", "der_composee_short", 6),
    ("terminale-der-variation-short", "der_variation_short", 6),
    ("terminale-der-tangente-short", "der_tangente_short", 6),
    ("terminale-der-optimisation-short", "der_optimisation_short", 6),
    ("terminale-der-defi-short", "der_defi_short", 6),
]

# ⭐ LE SEUIL, ETALONNE SUR LES 168 CLIPS REELS (voir --etalonner) : une marque ne peut
# pas tomber APRES la fin de son WAV. On laisse 0,15 s de tolerance pour l'arrondi a la
# milliseconde des cues et le dernier mot encore en cours de prononciation.
R_MAXI = 1.0
MARGE_FIN = 0.15
# ⛔ Un clip dont la derniere marque tombe avant la moitie de son WAV a perdu sa fin :
# c'est le symptome d'un debit plus RAPIDE a l'etape des marques, ou de cues jetees.
R_MINI = 0.50


def duree_wav(ch):
    with wave.open(str(ch), "rb") as w:
        return w.getnframes() / float(w.getframerate())


def mesurer(voix, script, n_attendu, detail=False):
    """Renvoie (fautes, ratios, lignes de detail) pour un episode."""
    fautes, ratios, lignes = [], [], []
    jv = VOIX / f"{voix}.json"
    jm = SCENES / f"{script}_marques.json"
    if not jv.exists():
        return [f"{voix} : la voix {jv.name} est absente"], [], []
    if not jm.exists():
        return [f"{voix} : les marques {jm.name} sont absentes"], [], []
    textes = json.loads(jv.read_text(encoding="utf-8"))
    marques = json.loads(jm.read_text(encoding="utf-8-sig"))
    if len(textes) != n_attendu:
        fautes.append(f"{voix} : {len(textes)} clips dans la voix, {n_attendu} attendus")
    for cle, texte in textes.items():
        wav = SONS / voix / f"{cle}.wav"
        if not wav.exists():
            fautes.append(f"{voix}/{cle} : WAV absent")
            continue
        d = duree_wav(wav)
        if d < 0.5:
            fautes.append(f"{voix}/{cle} : WAV de {d:.2f} s — vide ou tronque")
        L = marques.get(cle)
        if not L:
            fautes.append(f"{voix}/{cle} : aucune marque")
            continue
        # 1. les positions indexent LE texte de CE clip, et elles montent
        for (i1, _), (i2, _) in zip(L, L[1:]):
            if i2 <= i1:
                fautes.append(f"{voix}/{cle} : positions non croissantes ({i1} puis {i2})")
                break
        hors = [i for i, _ in L if not (0 <= i < len(texte))]
        if hors:
            fautes.append(f"{voix}/{cle} : {len(hors)} position(s) hors du texte "
                          f"(len={len(texte)}, pire={max(hors)})")
        # 2. les instants tiennent dans le WAV — le controle du DEBIT
        t_last = max(t for _, t in L)
        if t_last > d + MARGE_FIN:
            fautes.append(f"⛔⛔ {voix}/{cle} : derniere marque a {t_last:.2f} s pour un "
                          f"WAV de {d:.2f} s — LES MARQUES DATENT UNE AUTRE VOIX "
                          f"(debit different entre les deux etapes ?)")
        r = t_last / d if d else 0.0
        ratios.append((r, voix, cle, t_last, d))
        if r < R_MINI:
            fautes.append(f"⛔ {voix}/{cle} : derniere marque a {r:.0%} du WAV "
                          f"({t_last:.2f} s sur {d:.2f} s) — la fin du clip n'a plus de marque")
        if detail:
            lignes.append(f"    {cle:16} {len(L):4} marques  WAV {d:6.2f} s  "
                          f"derniere {t_last:6.2f} s  r={r:.3f}")
    return fautes, ratios, lignes


def main():
    detail = "--detail" in sys.argv
    toutes_fautes, tous_ratios, n_clips, n_marques = [], [], 0, 0
    empreintes = {}
    print("=== LES MARQUES CONTRE LEURS WAV — serie « derivation et variations » ===\n")
    for voix, script, n in EPISODES:
        fautes, ratios, lignes = mesurer(voix, script, n, detail)
        jm = SCENES / f"{script}_marques.json"
        nm = 0
        if jm.exists():
            m = json.loads(jm.read_text(encoding="utf-8-sig"))
            nm = sum(len(v) for v in m.values())
            empreintes[script] = hashlib.md5(jm.read_bytes()).hexdigest()
        n_clips += len(ratios)
        n_marques += nm
        etat = "✅" if not fautes else f"⛔ {len(fautes)}"
        rs = [r for r, *_ in ratios]
        plage = f"r de {min(rs):.3f} a {max(rs):.3f}" if rs else "—"
        print(f"{etat:5} {voix:40} {len(ratios):2} clips  {nm:4} marques  {plage}")
        for l in lignes:
            print(l)
        toutes_fautes += fautes
        tous_ratios += ratios

    # 3. les 12 fichiers de marques sont DISTINCTS. Le 27/11, deux episodes de la serie
    # continuite annoncaient le meme nombre de marques a un octet pres : de quoi
    # soupconner un fichier recopie. Il faut le mesurer, pas le supposer.
    print()
    if len(set(empreintes.values())) != len(empreintes):
        doubles = [s for s in empreintes if list(empreintes.values()).count(empreintes[s]) > 1]
        toutes_fautes.append(f"⛔⛔ fichiers de marques IDENTIQUES : {', '.join(doubles)}")
    else:
        print(f"✅ les {len(empreintes)} fichiers de marques ont {len(set(empreintes.values()))} "
              "empreintes md5 distinctes — aucun n'est la copie d'un autre")

    if tous_ratios:
        tous_ratios.sort()
        rs = [r for r, *_ in tous_ratios]
        moy = sum(rs) / len(rs)
        print(f"✅ {n_clips} clips, {n_marques} marques · rapport « derniere marque / duree "
              f"du WAV » : min {rs[0]:.3f}  moyenne {moy:.3f}  max {rs[-1]:.3f}")
        print("   les 3 plus bas :", ", ".join(
            f"{v.split('der-')[-1]}/{c} {r:.3f}" for r, v, c, *_ in tous_ratios[:3]))
        print("   les 3 plus hauts :", ", ".join(
            f"{v.split('der-')[-1]}/{c} {r:.3f}" for r, v, c, *_ in tous_ratios[-3:]))

    print()
    if toutes_fautes:
        for f in toutes_fautes:
            print("  ", f)
        print(f"\n⛔ {len(toutes_fautes)} faute(s) sur {n_clips} clips")
        return 1
    print(f"✅ {n_clips} clips controles, {n_marques} marques, 0 faute.")
    print("   (positions croissantes et dans le texte · aucune marque posterieure a la "
          "fin de son WAV · aucun clip qui perd sa fin · 16 empreintes distinctes)")
    return 0


def etalonner(autre, nom_voix=None):
    """L'instrument doit CRIER sur un fichier de marques pris a un AUTRE debit.

    ⛔⛔ LA VOIX SE NOMME, ELLE NE SE DEVINE PAS. Premiere version : je cherchais la
    voix dont les CLES correspondaient. Les huit shorts ont exactement les six memes
    cles (`00-accroche` … `04-abonne`), donc l'etalon comparait les marques d'un short
    aux WAV d'un AUTRE. Il criait quand meme — et c'est le pire cas : un instrument qui
    donne le bon verdict sur la mauvaise mesure."""
    print("=== ETALON : des marques prises a un autre debit doivent faire CRIER ===\n")
    ch = Path(autre)
    marques = json.loads(ch.read_text(encoding="utf-8-sig"))
    for voix, script, n in EPISODES:
        if nom_voix and voix != nom_voix:
            continue
        jv = VOIX / f"{voix}.json"
        textes = json.loads(jv.read_text(encoding="utf-8"))
        if set(textes) != set(marques):
            continue
        print(f"  (marques de {ch.name} contre les WAV de {voix})\n")
        cris = 0
        for cle in textes:
            wav = SONS / voix / f"{cle}.wav"
            if not wav.exists() or not marques.get(cle):
                continue
            d = duree_wav(wav)
            t = max(t for _, t in marques[cle])
            r = t / d
            verdict = "SILENCE"
            if t > d + MARGE_FIN or r < R_MINI:
                verdict = "⛔ CRIE"
                cris += 1
            print(f"  {cle:16} derniere {t:6.2f} s  WAV {d:6.2f} s  r={r:.3f}  {verdict}")
        print(f"\n{voix} : {cris} clip(s) sur {len(textes)} font crier l'instrument.")
        if cris:
            print("✅ l'instrument n'est pas endormi : il voit un debit qui ne correspond "
                  "pas au WAV.")
            print("⚠️ MAIS IL NE VOIT PAS TOUS LES CLIPS. Un clip qui finit par un "
                  "silence (un point, une respiration) encaisse un debit plus lent sans "
                  "depasser la fin de son WAV. L'instrument alerte sur l'EPISODE, il ne "
                  "blanchit pas un clip pris isolement.")
            return 0
        print("⛔ l'instrument est RESTE MUET sur des marques d'un autre debit — "
              "il ne garde rien. Ne pas se fier a son zero.")
        return 1
    print("⛔ cette voix n'a pas les memes cles que ce fichier de marques "
          "(⚠️ passer le nom de la voix en second argument : les 8 shorts partagent "
          "leurs 6 cles).")
    return 1


if __name__ == "__main__":
    if "--etalonner" in sys.argv:
        i = sys.argv.index("--etalonner")
        voix = sys.argv[i + 2] if len(sys.argv) > i + 2 else None
        sys.exit(etalonner(sys.argv[i + 1], voix))
    sys.exit(main())
