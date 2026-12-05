# manim/manifeste-equadiff.py
# LES 3 ENTRÉES DE LA SÉRIE « ÉQUATIONS DIFFÉRENTIELLES » (terminale spé, 05/12/2026) :
# E2 (y′ = ay), E3 (y′ = ay + b), S1 (short du café) → `manim/manifeste-youtube.json` et
# `lib/videos/videos-r2.json` (copies de travail). Copie de `manim/poste2/manifeste-exp.py`.
#
#   python -X utf8 manim/manifeste-equadiff.py            # contrôle seul : rien n'est écrit
#   python -X utf8 manim/manifeste-equadiff.py --ecrire   # écrit les deux JSON
#   … --suite : la SUITE seulement (E1, E4, E5, E6, short nénuphar), sans toucher E2, E3, S1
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
# suite (graine 513, validée le 05/12 après-midi)
LETTRES_VOIX.update({"equadiff_reconnaitre": "AC", "equadiff_solution_particuliere": "AC",
                     "equadiff_condition_initiale": "BC", "equadiff_defi": "BA", "nenuphar": "A"})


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


# ── LA SUITE (E1, E4, E5, E6, S2) : `--suite` n'écrit QUE ces 5 clés (E2, E3, S1 sont poussées) ──
EP_SUITE = [
    dict(
        k=1, micro="equadiff_reconnaitre", fichier="equadiff_reconnaitre", scene="EquadiffReconnaitreTerminale",
        ceinture="orange",
        titre="Et si l'inconnue était une fonction ? — Reconnaître une équation différentielle · Tle spé",
        situation="Chloé est météorologue. Elle suit la température d'un lac sans en connaître la formule, mais elle sait comment elle change : plus le lac est chaud par rapport à l'air, plus il se refroidit vite. Son inconnue n'est pas un nombre : c'est une fonction.",
        puces=[
            "une équation différentielle relie une fonction inconnue y à sa dérivée y′ (exemple : y′ = 2y)",
            "f est solution si, pour tout x, f′(x) est égal à ce que demande l'équation",
            "vérifier en trois gestes : on dérive, on remplace, on compare",
            "Chloé : θ(t) = 15 + 5 × exp(−0,1t) est solution de θ′ = −0,1 (θ − 15)",
            "le piège : l'égalité doit être vraie pour tout x, pas en un seul point (f(x) = x²)",
        ],
        defi="montre que f(x) = 5 × exp(−3x) est solution de y′ = −3y (réponse : f′(x) = −15 × exp(−3x) = −3 f(x) pour tout x)",
        chapitres=[
            "Un lac qui refroidit : Chloé, météorologue",
            "Une équation différentielle : y′ = 2y",
            "La définition : dériver, remplacer, comparer",
            "Question 1",
            "Revenons à Chloé : θ(t) = 15 + 5 × exp(−0,1t)",
            "Le piège : vrai pour tout x",
            "Question 2",
            "Au bac : trois lignes",
            "À toi de jouer",
            "Correction",
            "Ce que tu as appris",
        ],
        tags=["reconnaître une équation différentielle", "vérifier une solution", "météorologie",
              "température", "refroidissement"],
        questions=[
            dict(cle="04", question="Laquelle de ces écritures est une équation différentielle ?",
                 choix=["y′ = 2y", "2x + 3 = 0", "x² − 4 = 0"], reponse=0,
                 explication="y′ = 2y contient une fonction y et sa dérivée y′. B et C sont des équations dont l'inconnue est un nombre."),
            dict(cle="07", question="La fonction e³ˣ est-elle solution de y′ = 2y ?",
                 choix=["oui", "seulement en 0", "non"], reponse=2,
                 explication="Sa dérivée est 3 e³ˣ = 3 f(x), pas 2 f(x). A oublie de dériver l'exposant ; B : en 0, f′ vaut 3 et 2 f vaut 2."),
        ],
        centres=["meteo-climat"],
    ),
    dict(
        k=4, micro="equadiff_solution_particuliere", fichier="equadiff_solution_particuliere",
        scene="EquadiffSolutionParticuliereTerminale", ceinture="bleue",
        titre="Un polluant dans un étang ? — Vérifier une solution particulière · Tle spé",
        situation="Théo est biologiste. Un polluant arrive dans un étang, de moins en moins vite, pendant que l'eau s'en débarrasse peu à peu. Le modèle q′ = −q + 10 × exp(−t) n'a pas un second membre constant : il faut une solution particulière.",
        puces=[
            "quand le second membre n'est pas une constante, la formule de y′ = ay + b ne marche pas",
            "le théorème : si g est une solution particulière de y′ = ay + f, toutes les solutions sont g + C eᵃˣ",
            "vérifier une solution : on dérive et on remplace (la constante −3 pour y′ = 2y + 6)",
            "Théo : g(t) = 10t × exp(−t), donc q(t) = 10t × exp(−t) + C × exp(−t)",
            "le piège : on ajoute C eᵃˣ avec le a de l'équation, jamais une simple constante C",
        ],
        defi="montre que g(x) = 2x + 1 est solution de y′ = −y + 2x + 3, puis donne toutes les solutions (réponse : y = 2x + 1 + C × exp(−x))",
        chapitres=[
            "Un polluant dans un étang : Théo, biologiste",
            "Le modèle : q′ = −q + 10 × exp(−t)",
            "Le théorème : y = g + C eᵃˣ",
            "Question 1",
            "Revenons à Théo : g(t) = 10t × exp(−t)",
            "Le piège : C eᵃˣ, pas une simple constante",
            "Question 2",
            "Au bac : trois lignes",
            "À toi de jouer",
            "Correction",
            "Ce que tu as appris",
        ],
        tags=["solution particulière", "y' = ay + f", "pollution", "étang", "biologie", "écologie"],
        questions=[
            dict(cle="04", question="La fonction constante −3 est-elle solution de y′ = 2y + 6 ?",
                 choix=["oui", "non", "seulement en 0"], reponse=0,
                 explication="Sa dérivée est nulle, et 2 × (−3) + 6 = 0 aussi, pour tout x. B oublie de calculer ; C ne voit pas que rien ne dépend de x."),
            dict(cle="07", question="La fonction x est une solution particulière de y′ = −y + x + 1. Quelles sont toutes les solutions ?",
                 choix=["x + C", "C eˣ + x", "C e⁻ˣ + x"], reponse=2,
                 explication="g′ = 1 = −x + x + 1, et a = −1 : on ajoute C e⁻ˣ. A ajoute une simple constante ; B se trompe de signe pour a."),
        ],
        centres=["nature-ecologie"],
    ),
    dict(
        k=5, micro="equadiff_condition_initiale", fichier="equadiff_condition_initiale",
        scene="EquadiffConditionInitialeTerminale", ceinture="bleue",
        titre="Combien de médicament au bout de 2 heures ? — Condition initiale · Tle spé",
        situation="Awa est infirmière. Elle pose une perfusion : le médicament entre dans le sang à débit constant, pendant que le corps l'élimine peu à peu. Les solutions de q′ = −0,5 q + 3 forment une famille : laquelle est celle du patient ?",
        puces=[
            "les solutions forment une famille : q(t) = C × exp(−0,5t) + 6, une courbe pour chaque C",
            "une condition initiale y(x₀) = y₀ choisit une seule solution",
            "la méthode : on écrit les solutions, on remplace x par x₀, on trouve C",
            "Awa : q(0) = 0 donne C = −6, et q(2) = 6 − 6 × exp(−1), environ 3,8 mg",
            "le piège : eᵃˣ vaut 1 seulement en 0 (y(1) = 5 pour y′ = 2y donne C = 5 × exp(−2))",
        ],
        defi="le patient avait déjà 2 mg dans le sang : q(0) = 2, trouve q(t) (réponse : C = −4, q(t) = 6 − 4 × exp(−0,5t))",
        chapitres=[
            "Une perfusion : Awa, infirmière",
            "Le modèle : une famille de solutions",
            "La propriété : une seule solution",
            "Question 1",
            "Revenons à Awa : q(t) = 6 − 6 × exp(−0,5t)",
            "Le piège : eᵃˣ vaut 1 seulement en 0",
            "Question 2",
            "Au bac : trois lignes",
            "À toi de jouer",
            "Correction",
            "Ce que tu as appris",
        ],
        tags=["condition initiale", "solution unique", "perfusion", "infirmière", "médicament", "santé"],
        questions=[
            dict(cle="04", question="Les solutions de y′ = −y sont C e⁻ˣ. Laquelle vérifie y(0) = 3 ?",
                 choix=["3 eˣ", "3 e⁻ˣ", "e⁻³ˣ"], reponse=1,
                 explication="En 0, e⁰ = 1, donc y(0) = C = 3. A change le signe de l'exposant ; C met le 3 dans l'exposant."),
            dict(cle="07", question="Les solutions de y′ = −y + 4 sont C e⁻ˣ + 4. Que vaut C si y(0) = 10 ?",
                 choix=["10", "14", "6"], reponse=2,
                 explication="En 0 : C + 4 = 10, donc C = 6. A oublie le + 4 ; B ajoute 4 au lieu de l'enlever."),
        ],
        centres=["corps-sante"],
    ),
    dict(
        k=6, micro="equadiff_defi", fichier="equadiff_defi", scene="EquadiffDefiTerminale",
        ceinture="noire",
        titre="Dater un os au carbone 14 — Défi bac, équations différentielles · Tle spé",
        situation="Lucas est archéologue. Il a trouvé un os dans une grotte. Après la mort, le carbone 14 disparaît peu à peu, et jamais d'un coup : en mesurant ce qu'il en reste, Lucas peut dater l'os.",
        puces=[
            "le modèle : N′ = −λN, donc N(t) = N₀ × exp(−λt)",
            "la demi-vie : T = ln 2 / λ, quel que soit N₀ ; pour le carbone 14, T = 5730 ans",
            "Lucas : 30 % du carbone 14 restant, l'os a environ 9 950 ans",
            "le piège : on isole l'exponentielle AVANT de prendre le ln",
            "12,5 %, c'est un huitième : trois demi-vies, 17 190 ans",
        ],
        defi="un morceau de bois contient 80 % de son carbone 14 : quel est son âge, à 10 ans près ? (réponse : t = 5730 × (−ln 0,8) / ln 2, environ 1 840 ans)",
        chapitres=[
            "Un os dans une grotte : Lucas, archéologue",
            "Le modèle : N′ = −λN",
            "La demi-vie : T = ln 2 / λ",
            "Question 1",
            "Revenons à Lucas : environ 9 950 ans",
            "Le piège : isoler l'exponentielle avant le ln",
            "Question 2",
            "Au bac : trois lignes",
            "À toi de jouer",
            "Correction",
            "Ce que tu as appris",
        ],
        tags=["carbone 14", "datation", "demi-vie", "décroissance radioactive", "archéologie",
              "logarithme", "exercice type bac"],
        questions=[
            dict(cle="04", question="Au bout de 2 demi-vies (t = 2T), quelle part du carbone 14 reste-t-il ?",
                 choix=["rien", "un quart", "la moitié"], reponse=1,
                 explication="La moitié, puis la moitié de la moitié : un quart. A croit que deux moitiés font le tout ; C oublie la deuxième demi-vie."),
            dict(cle="07", question="Un autre os contient 12,5 % du carbone 14 de départ. Quel est son âge ?",
                 choix=["17 190 ans", "11 460 ans", "45 840 ans"], reponse=0,
                 explication="12,5 % = 1/8 : trois demi-vies, 3 × 5730 = 17 190 ans. B ne compte que deux demi-vies ; C multiplie par 8 au lieu de compter les moitiés."),
        ],
        centres=["histoire-geographie"],
    ),
]

SHORT_SUITE = dict(
    id="terminale-equadiff-nenuphar-short", micro="equadiff_y_prime_ay", fichier="equadiff_nenuphar_short",
    scene="EquadiffNenupharShort", ceinture="orange", renvoie_vers="terminale-equadiff-y-prime-ay",
    lettre="nenuphar", dossier="equadiff-y-prime-ay",
    titre="Un nénuphar double chaque jour : la moitié de l'étang, quel jour ? 🪷 — Tle spé #Shorts",
    accroche=("Un nénuphar double sa surface chaque jour. Au bout de 30 jours, il couvre tout l'étang. "
              "Sa vitesse de croissance est proportionnelle à sa surface : S′ = a S, donc S(t) = C × exp(at). "
              "Presque rien pendant des jours, puis tout d'un coup. Quel jour en couvrait-il la moitié ?\n\n"
              "🥋 Ceinture orange.\n"
              "👉 À toi : et le quart de l'étang, c'était quel jour ? Ta réponse en commentaire !\n\n"
              "▶️ L'épisode complet : {{LONGUE}}\n"
              f"🎯 Le coach : {coach_url('equadiff_y_prime_ay')}\n\n"
              "Fait à La Réunion 🌋 — Frédéric Lacoste\n"
              "Entraîne-toi sur eleveai.fr ou YouTube @eleveai974\n\n"
              "#Shorts #maths #terminale #bac #exponentielle"),
    tags=["équation différentielle", "y' = ay", "croissance exponentielle", "nénuphar", "doublement",
          "maths", "terminale", "spé maths", "bac", "lycée", "eleveai", "ceinture orange", "Shorts"],
    centres=["nature-ecologie"],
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
    if int(quest["02"][1]) != "ABC".index(LETTRES_VOIX[s.get("lettre", "cafe")]):
        raise SystemExit("⛔ short : lettre en désaccord avec la voix")
    nom = s["id"].removeprefix("terminale-")
    base = f"{DOSSIER}/{s.get('dossier', 'equadiff-y-prime-ay-b')}/eleveai-maths-terminale-{nom}"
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
    eps, sh = (EP_SUITE, SHORT_SUITE) if "--suite" in sys.argv else (EP, SHORT)
    for ep in eps:
        e, r = entree(ep, dry_run(ep["fichier"], ep["scene"]))
        entrees.append(e); r2[e["id"]] = r
    e, r = entree_short(sh, dry_run(sh["fichier"], sh["scene"], ("-r", "540,960")))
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
