# manim/poste2/controler-hd-logarithme.py
# LES CINQ CONTROLES D'UN HD de la serie « LOGARITHME NEPERIEN » (Tle spe, 30/11/2026).
#
#   python -X utf8 manim/poste2/controler-hd-logarithme.py e1
#
# ⭐ Recopie de `controler-hd-sinus-cosinus.py`. ⚠️ UNE difference de chemin, et
# elle se rate en silence : les socles de CETTE serie sont dans
# `manim/scripts/terminale/`, pas dans `manim/poste2/` comme ceux de l'original.
# Un `SOCLE` qui pointe vers un fichier ABSENT rend `date()` = None, et le
# controle de fraicheur passe au vert en ne comparant a rien. D'ou le garde
# d'existence juste apres, qui refuse de demarrer.
#
# ⛔⛔ POURQUOI IL EXISTE, ET POURQUOI IL SORT EN ERREUR. Le § 11.3 de la note liste
# cinq controles a faire apres CHAQUE HD, avant de lancer le suivant. Ils sont
# mecanisables en entier, et tant qu'ils ne le sont pas ils se font a la main — et
# « un controle a la main se saute ». Celui-ci les fait tous et **sort en code 1**
# plutot que de rendre un rapport qu'on survolerait en disant « ça a l'air bon ».
#
# ⚠️ IL NE REND RIEN ET NE CORRIGE RIEN : il DIT. Un outil qui corrige tout seul cache
# ce qu'il a corrige. Refaire est le travail de `hd-logarithme.sh`.
#
# ⭐ Les cinq, et ce que chacun attrape :
#   1. DUREE   — celle du HD contre celle de son `-ql`. Un ecart dit qu'un clip manque,
#                ou qu'un `attendre_voix` a derape. ⚠️ C'est le seul controle qui voit
#                une scene TRONQUEE : un rendu qui s'arrete a l'ecran 11 sur 15 sort un
#                MP4 parfaitement valide, plus court, et rien d'autre ne le dit.
#   2. RESOLUTION — 1920x1080 pour un paysage, 1080x1920 pour un short. Un `-r` oublie
#                rend en paysage sans se plaindre, et la planche a l'air normale.
#   3. AUDIO   — une piste, et non vide. Un rendu sans WAV sort MUET et a l'air normal.
#                ⭐ On verifie aussi que la piste DURE a peu pres comme la video : une
#                piste presente mais tronquee est le cas que « presence » laisse passer.
#   4. FRAICHEUR — le MP4 posterieur a son script, au SOCLE, a ses WAV et a ses MARQUES.
#                ⛔ Les WAV et les marques, pas le JSON de la voix : `--refaire` les
#                regenere sans toucher au JSON (meme piege que pour les planches).
#   5. BORDS   — zero. La derniere mesure avant publication.
#
# ⛔ Si un controle echoue : on ARRETE la serie et on le dit au chef d'orchestre. On
# n'enchaine pas sur l'episode suivant.

import json
import subprocess
import sys
import wave
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

RACINE = Path(__file__).resolve().parents[2]
MEDIA = RACINE / "manim" / "scripts" / "terminale" / "media" / "videos"
SCENES = RACINE / "manim" / "scripts" / "terminale"
SOCLE = SCENES / "ln_ecrans.py"
SOCLE_SHORT = SCENES / "ln_ecrans_short.py"
for _s in (SOCLE, SOCLE_SHORT):
    if not _s.exists():
        sys.exit(f"⛔ socle introuvable : {_s} — le controle de fraicheur serait muet")

# cle -> (script, voix, socle, largeur, hauteur, dossier -ql)
EPISODES = {
    "e1": ("ln_definition", "terminale-ln-definition", SOCLE, 1920, 1080, "480p15"),
    "e2": ("ln_proprietes", "terminale-ln-proprietes", SOCLE, 1920, 1080, "480p15"),
    "e3": ("ln_deriver", "terminale-ln-deriver", SOCLE, 1920, 1080, "480p15"),
    "e4": ("ln_equation_inequation", "terminale-ln-equation-inequation", SOCLE, 1920, 1080, "480p15"),
    "e5": ("ln_limite", "terminale-ln-limite", SOCLE, 1920, 1080, "480p15"),
    "e6": ("ln_defi", "terminale-ln-defi", SOCLE, 1920, 1080, "480p15"),
    "s1": ("ln_definition_short", "terminale-ln-definition-short", SOCLE_SHORT, 1080, 1920, "854p15"),
    "s2": ("ln_proprietes_short", "terminale-ln-proprietes-short", SOCLE_SHORT, 1080, 1920, "854p15"),
    "s3": ("ln_deriver_short", "terminale-ln-deriver-short", SOCLE_SHORT, 1080, 1920, "854p15"),
    "s4": ("ln_equation_inequation_short", "terminale-ln-equation-inequation-short", SOCLE_SHORT, 1080, 1920, "854p15"),
    "s5": ("ln_limite_short", "terminale-ln-limite-short", SOCLE_SHORT, 1080, 1920, "854p15"),
    "s6": ("ln_defi_short", "terminale-ln-defi-short", SOCLE_SHORT, 1080, 1920, "854p15"),
}

# ⭐ L'ECART DE DUREE TOLERE, et c'est un SEUIL ETALONNE, pas une intuition. Le `-ql`
# tourne a 15 images/s et le HD a 60 : chaque `wait()` est arrondi au cadre, donc les
# deux durees different structurellement de quelques centiemes par animation. Sur ~250
# animations ca fait moins d'une seconde. ⛔ Au-dela de 2 s, ce n'est plus l'arrondi.
ECART_DUREE = 2.0
# ⛔⛔ LA PISTE AUDIO S'ARRETE AVANT LA VIDEO, ET C'EST VOULU — l'etalon recopie
# de la serie sinus a crié sur le PREMIER HD du logarithme, a juste titre.
# La video se termine exactement **une marge de `attendre_voix` apres la derniere
# syllabe** : c'est le dernier souffle de l'ecran d'abonnement. Pour cette serie :
#   paysage : `page_abonnement` demande 1,4 + RESPIRATION 0,7 = **2,1 s**
#   short   : `fin_short`       demande 1,0 + RESPIRATION 0,7 = **1,7 s**
# Mesure sur e1 (30/11) : video 468,30 s, piste 466,24 s, soit **2,06 s** — la queue
# attendue a 0,04 s pres, l'arrondi a l'image. L'ancien seuil de 2,0 s la refusait.
# ⛔ On ne l'elargit donc PAS « un peu » : on le CALCULE, et on garde le controle
# serre. Une piste tronquee d'un clip manque de plusieurs DIZAINES de secondes, elle
# ne se cache pas dans 0,6 s de jeu.
# ⭐⭐ Et le test devient a DEUX cotes : une piste PLUS LONGUE que la video (ecart
# negatif) n'a aucune explication et doit crier aussi — l'ancien `abs()` la tolerait
# jusqu'a 2 s.
QUEUE = {"paysage": 1.4 + 0.7, "short": 1.0 + 0.7}
JEU_QUEUE = 0.6


def ffprobe(args):
    r = subprocess.run(["ffprobe", "-v", "error"] + args,
                       capture_output=True, text=True)
    return r.stdout.strip()


def duree(ch):
    v = ffprobe(["-show_entries", "format=duration", "-of", "csv=p=0", str(ch)])
    return float(v) if v else None


def date(p):
    return p.stat().st_mtime if p is not None and p.exists() else None


def date_wav(voix):
    d = RACINE / "public" / "sons" / voix
    ts = [w.stat().st_mtime for w in d.glob("*.wav")] if d.exists() else []
    return max(ts) if ts else None


def main(cle):
    if cle not in EPISODES:
        sys.exit(f"⛔ cle inconnue : {cle} (attendu : {', '.join(EPISODES)})")
    script, voix, socle, larg, haut, doss_ql = EPISODES[cle]
    hd = next(iter(MEDIA.joinpath(script).glob(f"*/{cle}-hd.mp4")), None)
    ql = MEDIA / script / doss_ql / f"{cle}-ql.mp4"
    print(f"=== LES CINQ CONTROLES DU HD — {cle} · {script} ===\n")
    if hd is None or not hd.exists():
        sys.exit(f"⛔ aucun HD : {MEDIA/script}/*/{cle}-hd.mp4 est absent")
    print(f"HD  : {hd.relative_to(RACINE)}")
    print(f"-ql : {ql.relative_to(RACINE) if ql.exists() else 'ABSENT'}\n")
    fautes = []

    # 1. DUREE
    # ⛔⛔ LE -ql DOIT ETRE FRAIS, LUI AUSSI — trou vu le 29/11 sur E3. Ce controle
    # compare le HD a son -ql ; si le -ql date d'AVANT la derniere correction du script,
    # on compare le neuf a un souvenir, et le controle se tait pour une mauvaise raison.
    # Sur E3 ca n'a rien change (ma correction ne touchait pas la duree totale) — c'est
    # une chance, pas une excuse. Un garde qui ne tient que par chance ne tient pas.
    d_hd = duree(hd)
    d_ql = duree(ql) if ql.exists() else None
    src0 = SCENES / f"{script}.py"
    marq0 = SCENES / f"{script}_marques.json"
    if d_ql is not None:
        t_ql = date(ql)
        perimes = [nom for nom, t in (("son script", date(src0)), ("le socle", date(socle)),
                                      ("ses WAV", date_wav(voix)), ("ses marques", date(marq0)))
                   if t is not None and t > t_ql]
        if perimes:
            fautes.append(f"1. DUREE : le -ql est PERIME ({', '.join(perimes)} plus recent) "
                          "— on comparerait le HD a un souvenir. Refaire la planche.")
            print(f"⛔ 1. DUREE      le -ql est PERIME : {', '.join(perimes)} plus recent que lui")
            d_ql = None
    if d_ql is None:
        if not fautes:
            fautes.append("1. DUREE : pas de -ql pour comparer — le controle ne peut pas se faire")
            print(f"⛔ 1. DUREE      HD {d_hd:.2f} s · pas de -ql")
    else:
        ec = abs(d_hd - d_ql)
        ok = ec <= ECART_DUREE
        print(f"{'✅' if ok else '⛔'} 1. DUREE      HD {d_hd:7.2f} s · -ql {d_ql:7.2f} s · "
              f"ecart {ec:.2f} s (tolere {ECART_DUREE})")
        if not ok:
            fautes.append(f"1. DUREE : ecart de {ec:.2f} s entre le HD et son -ql "
                          "— un clip manque, ou un attendre_voix a derape")

    # 2. RESOLUTION
    wh = ffprobe(["-select_streams", "v:0", "-show_entries", "stream=width,height",
                  "-of", "csv=p=0:s=x", str(hd)])
    ok = wh == f"{larg}x{haut}"
    print(f"{'✅' if ok else '⛔'} 2. RESOLUTION {wh} (attendu {larg}x{haut})")
    if not ok:
        fautes.append(f"2. RESOLUTION : {wh} au lieu de {larg}x{haut} "
                      "— un -r oublie rend en paysage sans se plaindre")

    # 3. AUDIO
    cod = ffprobe(["-select_streams", "a:0", "-show_entries", "stream=codec_name",
                   "-of", "csv=p=0", str(hd)])
    d_a = ffprobe(["-select_streams", "a:0", "-show_entries", "stream=duration",
                   "-of", "csv=p=0", str(hd)])
    d_a = float(d_a) if d_a and d_a != "N/A" else None
    if not cod:
        print("⛔ 3. AUDIO      AUCUNE piste — le rendu est MUET et a l'air normal")
        fautes.append("3. AUDIO : aucune piste audio dans le HD")
    elif d_a is None:
        print(f"✅ 3. AUDIO      piste {cod} presente (duree non annoncee par le conteneur)")
    else:
        q = QUEUE["short" if cle.startswith("s") else "paysage"]
        ecart = d_hd - d_a                      # > 0 : la video depasse, c'est la queue
        ok = -0.2 <= ecart <= q + JEU_QUEUE
        print(f"{'✅' if ok else '⛔'} 3. AUDIO      piste {cod} · {d_a:.2f} s "
              f"pour une video de {d_hd:.2f} s · queue {ecart:+.2f} s "
              f"(attendue {q:.1f}, tolerance [{-0.2:+.1f} ; {q + JEU_QUEUE:+.1f}])")
        if not ok:
            pourquoi = ("la piste DEPASSE la video" if ecart < 0 else
                        "la queue est trop longue — un clip manque a la fin")
            fautes.append(f"3. AUDIO : queue de {ecart:+.2f} s au lieu de {q:.1f} — {pourquoi}")

    # 4. FRAICHEUR
    t_hd = date(hd)
    src = SCENES / f"{script}.py"
    marq = SCENES / f"{script}_marques.json"
    vieux = [(nom, t) for nom, t in (("son script", date(src)), ("le socle", date(socle)),
                                     ("ses WAV", date_wav(voix)), ("ses marques", date(marq)))
             if t is not None and t > t_hd]
    if vieux:
        det = ", ".join(f"{n} (+{t - t_hd:.0f} s)" for n, t in vieux)
        print(f"⛔ 4. FRAICHEUR PERIME — plus recent que le HD : {det}")
        fautes.append(f"4. FRAICHEUR : le HD est plus vieux que {det}")
    else:
        print("✅ 4. FRAICHEUR HD posterieur a son script, au socle, aux WAV et aux marques")

    # 5. BORDS
    r = subprocess.run([sys.executable, "-X", "utf8",
                        str(RACINE / "scripts" / "verifier-bords-video.py"), str(hd)],
                       capture_output=True, text=True, cwd=str(RACINE))
    sortie = (r.stdout or "") + (r.stderr or "")
    derniere = [l for l in sortie.splitlines() if l.strip()]
    resume = derniere[-1] if derniere else "(aucune sortie)"
    ok = "0 instant" in sortie
    print(f"{'✅' if ok else '⛔'} 5. BORDS      {resume}")
    if not ok:
        fautes.append(f"5. BORDS : {resume}")

    print()
    if fautes:
        for f in fautes:
            print("  ⛔", f)
        print(f"\n⛔ {len(fautes)} controle(s) en echec sur 5.")
        print("⛔ ON ARRETE LA SERIE ET ON LE DIT AU CHEF D'ORCHESTRE. "
              "On n'enchaine pas sur l'episode suivant.")
        return 1
    print("✅ LES CINQ CONTROLES SONT AU VERT.")
    print("⚠️ Et ils ne disent rien de l'IMAGE : regarder l'ecran final avant de "
          "declarer l'episode bon (§ 11.3).")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else ""))
