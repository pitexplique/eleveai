# manim/manifeste-equadiff.py
# LES 3 ENTRÉES DE LA SÉRIE « ÉQUATIONS DIFFÉRENTIELLES » (terminale spé, 05/12/2026) :
# E2 (y′ = ay), E3 (y′ = ay + b), S1 (short du café) → `manim/manifeste-youtube.json` et
# `lib/videos/videos-r2.json` (copies de travail). Copie de `manim/poste2/manifeste-exp.py`.
#
#   python -X utf8 manim/manifeste-equadiff.py            # contrôle seul : rien n'est écrit
#   python -X utf8 manim/manifeste-equadiff.py --ecrire   # écrit les deux JSON
#
# ⛔⛔ Les instants ne se devinent pas : chapitres et `t` des questions viennent des lignes ECRAN /
# QUESTION du DRY RUN de chaque scène. La lettre juste est confrontée : voix (table « graine 512 »
# de SCRIPTS-tle-equations-differentielles.md), entrée ci-dessous, et `reponse=` du dry run.
# ⛔ On ne remplace QUE nos 3 clés : les deux JSON sont partagés (autres modifs non commitées
# laissées telles quelles) ; commit par clés avec manim/poste2/commit-cles-exp.sh.
# ⛔ Aucun « ^ », aucun chevron < > ; les exposants à virgule s'écrivent exp(−0,5x).

import json
import os
import re
import subprocess
import sys
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
RACINE = Path(__file__).resolve().parents[1]
MANIM = RACINE / "manim"
REGISTRE = MANIM / "manifeste-youtube.json"
R2 = RACINE / "lib" / "videos" / "videos-r2.json"

NOTION = "equation_differentielle"
CLASSE = "terminale-spe"
SERIE = "Maths Tle spé"
FICHE = "https://www.eleveai.fr/fiches-exercices/maths/terminale-spe/equation-differentielle"
# (vérifié le 05/12 : registre.ts « maths/terminale-spe/equation-differentielle » et le dossier app/ existent)
TOTAL = 6
DOSSIER = "terminale/maths/analyse"
TAGS_FIN = ["équation différentielle", "équations différentielles", "exponentielle", "analyse",
            "maths", "terminale", "spé maths", "bac", "lycée", "EleveAI"]
ECRANS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "09b", "10"]
LETTRES_VOIX = {"equadiff_y_prime_ay": "BC", "equadiff_y_prime_ay_b": "BA", "cafe": "A"}


def coach_url(micro, absolu=True):
    q = f"/coach/serie?classe={CLASSE}&matiere=maths&notion={NOTION}&microId={micro}&display=simple"
    return ("https://www.eleveai.fr" + q) if absolu else q


EP = [
    dict(
        k=2, micro="equadiff_y_prime_ay", fichier="equadiff_y_prime_ay", scene="EquadiffYPrimeAyTerminale",
        ceinture="verte",
        titre="Un virus qui se propage dans un réseau ? — Résoudre y′ = ay · Tle spé",
        situation="Nora est analyste en cybersécurité. Un virus informatique se propage dans un réseau : plus il y a d'ordinateurs infectés, plus ils en infectent d'autres. À chaque instant, la vitesse de propagation vaut la moitié du nombre d'ordinateurs déjà touchés. Quelle fonction décrit l'épidémie ?",
        puces=[
            "traduire la situation : y′ = 0,5 y, l'inconnue est une FONCTION",
            "le théorème : les solutions de y′ = ay sont les fonctions x ↦ C eᵃˣ, C réel",
            "la vérification : (C eᵃˣ)′ = C × a × eᵃˣ = a × y",
            "Nora : y(t) = 100 × exp(0,5t), environ 272 ordinateurs au bout de 2 heures",
            "le piège : on isole y′ avant de lire a (3y′ = y donne a = 1/3, pas 3)",
        ],
        defi="résous y′ = −0,5 y, puis trouve la solution qui vaut 4 en 0 (réponse : y(x) = 4 × exp(−0,5x), elle décroît car a est négatif)",
        chapitres=[
            "Un virus dans un réseau : Nora, analyste en cybersécurité",
            "Traduisons : y′ = 0,5 y",
            "Le théorème : y′ = ay",
            "Question 1",
            "Revenons à Nora : y(t) = 100 × exp(0,5t)",
            "Le piège : isoler y′ avant de lire a",
            "Question 2",
            "Au bac : trois lignes",
            "À toi de jouer",
            "Correction",
            "Ce que tu as appris",
        ],
        tags=["y' = ay", "solution générale", "virus informatique", "cybersécurité", "propagation",
              "croissance exponentielle"],
        questions=[
            dict(cle="04", question="Quelles sont les solutions de y′ = −2y ?",
                 choix=["C e²ˣ", "C e⁻²ˣ", "−2 eˣ"], reponse=1,
                 explication="Ici a = −2 : les solutions sont C e⁻²ˣ. A perd le signe moins ; C met a devant, au lieu de le mettre dans l'exposant."),
            dict(cle="07", question="Quelles sont les solutions de 2y′ − 5y = 0 ?",
                 choix=["C e⁵ˣ", "C × exp(−2,5x)", "C × exp(2,5x)"], reponse=2,
                 explication="On isole y′ : 2y′ = 5y, donc y′ = 2,5 y et a = 2,5. A oublie de diviser par 2 ; B se trompe de signe en faisant passer 5y."),
        ],
        centres=["technologie-ia"],
    ),
    dict(
        k=3, micro="equadiff_y_prime_ay_b", fichier="equadiff_y_prime_ay_b", scene="EquadiffYPrimeAyBTerminale",
        ceinture="verte",
        titre="Quelle vitesse limite en parachute ? — Résoudre y′ = ay + b · Tle spé",
        situation="Hugo est moniteur de parachutisme. Quand il saute de l'avion, il accélère ; mais plus il va vite, plus l'air le freine. Au bout d'un moment, sa vitesse ne monte presque plus. Quelle vitesse ne dépassera-t-il pas ?",
        puces=[
            "le modèle : v′ = −0,2 v + 10, de la forme y′ = ay + b",
            "le théorème (a non nul) : les solutions sont x ↦ C eᵃˣ − b/a, C réel",
            "−b/a est la solution constante : sa dérivée est nulle",
            "Hugo : v(t) = 50 − 50 × exp(−0,2t), vitesse limite 50 m/s, soit 180 km/h",
            "le piège : la formule ne marche que si b est une constante",
        ],
        defi="la limite de 50 − 50 × exp(−0,2t) quand t tend vers +∞, puis la vitesse au bout de 5 secondes (réponse : 50 m/s, et v(5) = 50 − 50 e⁻¹ ≈ 31,6 m/s)",
        chapitres=[
            "Un saut en parachute : Hugo, moniteur",
            "Le modèle : v′ = −0,2 v + 10",
            "Le théorème : y′ = ay + b",
            "Question 1",
            "Revenons à Hugo : la vitesse limite",
            "Le piège : b doit être une constante",
            "Question 2",
            "Au bac : trois lignes",
            "À toi de jouer",
            "Correction",
            "Ce que tu as appris",
        ],
        tags=["y' = ay + b", "solution constante", "vitesse limite", "parachutisme", "chute",
              "physique"],
        questions=[
            dict(cle="04", question="Quelle est la solution constante de y′ = 2y − 6 ?",
                 choix=["−3", "3", "6"], reponse=1,
                 explication="a = 2 et b = −6 : −b/a = 6 ÷ 2 = 3, et 2 × 3 − 6 = 0. A oublie un signe moins ; C oublie de diviser par a."),
            dict(cle="07", question="Toutes les solutions de y′ = −3y + 12 se rapprochent d'une même droite. Laquelle ?",
                 choix=["y = 4", "y = −4", "y = 12"], reponse=0,
                 explication="−b/a = −12 ÷ (−3) = 4, et C e⁻³ˣ tend vers 0 en +∞. B se trompe de signe ; C prend b au lieu de −b/a."),
        ],
        centres=["sport"],
    ),
]

SHORT = dict(
    id="terminale-equadiff-cafe-short", micro="equadiff_y_prime_ay_b", fichier="equadiff_cafe_short",
    scene="EquadiffCafeShort", ceinture="orange", renvoie_vers="terminale-equadiff-y-prime-ay-b",
    titre="Café chaud ou tiède : la même température à la fin ? ☕ — Tle spé #Shorts",
    accroche=("Tous les cafés du monde, chauds ou tièdes, finissent à la même température. Le café refroidit "
              "d'autant plus vite qu'il est plus chaud que la pièce : θ′ = −0,1 (θ − 20). À 20 °C, la dérivée "
              "est nulle : c'est la solution constante, et toutes les courbes s'y couchent. Et une soupe à 90 °C ?\n\n"
              "🥋 Ceinture orange.\n"
              "👉 À toi : une boisson glacée à 5 °C, dans cette pièce : elle monte ou elle descend ? Et vers combien ? "
              "Ta réponse en commentaire !\n\n"
              "▶️ L'épisode complet : {{LONGUE}}\n"
              f"🎯 Le coach : {coach_url('equadiff_y_prime_ay_b')}\n\n"
              "Fait à La Réunion 🌋 — Frédéric Lacoste\n"
              "Entraîne-toi sur eleveai.fr ou YouTube @eleveai974\n\n"
              "#Shorts #maths #terminale #bac #café"),
    tags=["équation différentielle", "solution constante", "refroidissement", "café", "température",
          "y' = ay + b", "maths", "terminale", "spé maths", "bac", "lycée", "eleveai", "ceinture orange",
          "Shorts"],
    centres=["sciences"],
)


def tiret(s):
    return s.replace("_", "-")


def mmss(t):
    t = int(t)
    return f"{t // 60:02d}:{t % 60:02d}"


def dry_run(fichier, scene, extra=()):
    env = dict(os.environ, PYTHONIOENCODING="utf-8", AUDIT="1")
    r = subprocess.run([sys.executable, "-X", "utf8", "-m", "manim", "render", "-ql", "--dry_run", *extra,
                        f"scripts/terminale/{fichier}.py", scene],
                       cwd=MANIM, env=env, capture_output=True, encoding="utf-8", errors="replace")
    txt = (r.stdout + "\n" + r.stderr).replace("\r", "\n")
    lignes = [l for l in txt.split("\n") if re.match(r"^(ECRAN|QUESTION|RETARD|AVANCE|BORD)", l)]
    if r.returncode != 0 or not lignes:
        raise SystemExit(f"⛔ dry run {fichier} en échec (code {r.returncode}) :\n{txt[-1500:]}")
    return "\n".join(lignes) + "\n"


def lire(log):
    ecrans = {m.group(1): float(m.group(2)) for m in re.finditer(r"^ECRAN (\w+)-\S+ t=([\d.]+)", log, re.M)}
    quest = {m.group(1): (m.group(2), m.group(3))   # le « t=mm:ss » écrit par la scène, tel quel
             for m in re.finditer(r"^QUESTION (\w+)-\S+ t=(\S+) \([\d.]+\)(?: reponse=(\d))?", log, re.M)}
    alertes = re.findall(r"^((?:RETARD|AVANCE|BORD).*)$", log, re.M)
    return ecrans, quest, alertes


def entree(ep, log):
    ecrans, quest, alertes = lire(log)
    if alertes:
        raise SystemExit(f"⛔ {ep['micro']} : alertes du dry run {alertes}")
    manque = [c for c in ["00"] + ECRANS if c not in ecrans]
    if manque:
        raise SystemExit(f"⛔ {ep['micro']} : écrans absents du dry run : {manque}")
    chap = [["00:00", ep["chapitres"][0]]] + [[mmss(ecrans[c]), n] for c, n in zip(ECRANS[1:], ep["chapitres"][1:])]
    qs = []
    for i, q in enumerate(ep["questions"]):
        voix = "ABC".index(LETTRES_VOIX[ep["micro"]][i])
        t, ecran = quest[q["cle"]]
        if not (q["reponse"] == voix == int(ecran)):
            raise SystemExit(f"⛔ {ep['micro']} Q{q['cle']} : lettres en désaccord (entrée {q['reponse']}, voix {voix}, écran {ecran})")
        qs.append({"t": t, "question": q["question"], "choix": q["choix"], "reponse": q["reponse"],
                   "explication": q["explication"]})
    m = tiret(ep["micro"]).removeprefix("equadiff-")
    base = f"{DOSSIER}/equadiff-{m}/eleveai-maths-terminale-equadiff-{m}"
    acc = (ep["situation"] + "\n\nDans cette vidéo :\n" + "\n".join("• " + p for p in ep["puces"])
           + "\n\n⏸ 2 questions-pauses : mets pause, et choisis !"
           + f"\n🥋 Ceinture {ep['ceinture']}."
           + f"\nUn défi en fin de vidéo, avec sa correction : {ep['defi']}."
           + "\n\nPour s'entraîner :"
           + f"\n• les exercices corrigés : {FICHE}"
           + f"\n• la série du coach sur cette compétence : {coach_url(ep['micro'])}"
           + f"\n\n📈 Épisode {ep['k']} sur {TOTAL} de la série Équations différentielles d'EleveAI (terminale, spécialité maths).")
    e = {"id": f"terminale-equadiff-{m}", "notionId": NOTION, "microId": ep["micro"], "classe": CLASSE,
         "ceinture": ep["ceinture"], "serie": SERIE, "type": "longue", "fichier": base + ".mp4",
         "miniature": base + ".png", "titre": ep["titre"], "accroche": acc, "chapitres": chap,
         "tags": ep["tags"] + TAGS_FIN, "questions": qs, "centres": ep["centres"], "plus_tard": True}
    r2 = {"fichier": base + ".mp4", "poster": base + ".png", "vignette": base + ".vignette.webp",
          "titre": ep["titre"], "short": False, "youtube": None, "coach": coach_url(ep["micro"], False)}
    return e, r2


def entree_short(s, log):
    ecrans, quest, alertes = lire(log)
    if alertes:
        raise SystemExit(f"⛔ short : alertes du dry run {alertes}")
    if int(quest["02"][1]) != "ABC".index(LETTRES_VOIX["cafe"]):
        raise SystemExit("⛔ short : lettre en désaccord avec la voix")
    base = f"{DOSSIER}/equadiff-y-prime-ay-b/eleveai-maths-terminale-equadiff-cafe-short"
    e = {"id": s["id"], "notionId": NOTION, "microId": s["micro"], "classe": CLASSE, "ceinture": s["ceinture"],
         "serie": SERIE, "type": "short", "renvoie_vers": s["renvoie_vers"], "fichier": base + ".mp4",
         "miniature": base + ".png", "titre": s["titre"], "accroche": s["accroche"], "tags": s["tags"],
         "centres": s["centres"], "plus_tard": True}
    r2 = {"fichier": base + ".mp4", "poster": base + ".png", "vignette": base + ".vignette.webp",
          "titre": s["titre"], "short": True, "youtube": None, "coach": coach_url(s["micro"], False)}
    return e, r2


def controles(e):
    ennuis = []
    tout = json.dumps(e, ensure_ascii=False)
    if "^" in tout:
        ennuis.append("un « ^ »")
    if re.search(r"[<>]", e["titre"] + e["accroche"] + json.dumps(e.get("chapitres", []), ensure_ascii=False)):
        ennuis.append("un chevron < >")
    if len(e["titre"]) > 100:
        ennuis.append(f"titre de {len(e['titre'])} caractères")
    if "chapitres" in e:
        ts = [c[0] for c in e["chapitres"]]
        if ts != sorted(ts) or len(set(ts)) != len(ts):
            ennuis.append(f"chapitres pas croissants : {ts}")
    return ennuis


def format_de(obj, txt):
    for ind in (None, 1, 2):
        for sep in ((",", ":"), (",", ": ")):
            s = json.dumps(obj, indent=ind, separators=sep, ensure_ascii=False)
            for fin in ("", "\n"):
                if s + fin == txt:
                    return dict(indent=ind, separators=sep, ensure_ascii=False), fin
    raise SystemExit("⛔ format introuvable : on n'écrit pas")


def main():
    ecrire = "--ecrire" in sys.argv
    entrees, r2 = [], {}
    for ep in EP:
        e, r = entree(ep, dry_run(ep["fichier"], ep["scene"]))
        entrees.append(e); r2[e["id"]] = r
    e, r = entree_short(SHORT, dry_run(SHORT["fichier"], SHORT["scene"], ("-r", "540,960")))
    entrees.append(e); r2[e["id"]] = r
    bloque = False
    for e in entrees:
        ennuis = controles(e)
        print(f"{'⛔' if ennuis else '✅'} {e['id']} ({len(e['titre'])} car.) : "
              + (", ".join(q["t"] for q in e.get("questions", [])) or "short"))
        for c in e.get("chapitres", []):
            print("    ", c[0], c[1])
        for x in ennuis:
            print("   ⛔", x); bloque = True
    if bloque:
        raise SystemExit("⛔ contrôles en échec : rien n'est écrit")
    if not ecrire:
        print("\n(contrôle seul : --ecrire pour écrire)")
        return
    txt = REGISTRE.read_text(encoding="utf-8")
    reg = json.loads(txt)
    fmt, fin = format_de(reg, txt)
    nos = {e["id"]: e for e in entrees}
    vus = set()
    reg["videos"] = [nos[v["id"]] if v.get("id") in nos and not vus.add(v["id"]) else v for v in reg["videos"]]
    reg["videos"] += [e for i, e in nos.items() if i not in vus]
    with open(REGISTRE, "w", encoding="utf-8", newline="") as f:
        f.write(json.dumps(reg, **fmt) + fin)
    print(f"\nmanifeste : {len(vus)} remplacée(s), {len(nos) - len(vus)} ajoutée(s)")
    txt = R2.read_text(encoding="utf-8")
    d = json.loads(txt)
    fmt, fin = format_de(d, txt)
    d.update(r2)
    with open(R2, "w", encoding="utf-8", newline="") as f:
        f.write(json.dumps(d, **fmt) + fin)
    print(f"videos-r2.json : {len(r2)} clés écrites")


if __name__ == "__main__":
    main()
