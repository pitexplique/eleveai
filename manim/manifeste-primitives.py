# manim/manifeste-primitives.py
# LES 6 ENTRÉES DE LA SÉRIE « PRIMITIVES ET INTÉGRALES » (terminale spé, style lycée, 06/12/2026) →
# `manim/manifeste-youtube.json` et `lib/videos/videos-r2.json` (copies de travail).
# Copie adaptée de `manim/manifeste-equadiff.py` (les écrans changent d'un épisode à l'autre : chaque
# épisode donne ses chapitres avec la CLÉ de l'écran).
#
#   python -X utf8 manim/manifeste-primitives.py [filtre]             # contrôle seul : rien n'est écrit
#   python -X utf8 manim/manifeste-primitives.py [filtre] --ecrire    # écrit les deux JSON (nos clés seulement)
#   … --journaux <dossier> : lit <dossier>/<fichier>.log (dry run déjà fait) au lieu de le relancer
#
# ⛔⛔ Les instants ne se devinent pas : chapitres et `t` des questions viennent des lignes ECRAN /
# QUESTION du DRY RUN de chaque scène. La lettre juste est confrontée : voix (table LETTRES_VOIX, les
# « Réponse X » des JSON de voix), entrée ci-dessous, et `reponse=` du dry run.
# ⛔ On ne remplace QUE nos clés : les deux JSON sont partagés (autres modifs non commitées laissées
# telles quelles) ; commit par clés (manim/outils-commit-cles.py).
# ⛔ Aucun « ^ », aucun chevron < > ; exp(x) s'écrit en toutes lettres ou avec un vrai exposant.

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

NOTION = "primitive_integrale"
CLASSE = "terminale-spe"
SERIE = "Maths Tle spé"
FICHE = "https://www.eleveai.fr/fiches-exercices/maths/terminale-spe/primitive-integrale"
# (vérifié le 06/12 : registre.ts « maths/terminale-spe/primitive-integrale » et le dossier app/ existent)
SIMULATEUR = "https://www.eleveai.fr/simulateur-integrale"
TOTAL = 6
DOSSIER = "terminale/maths/analyse"
TAGS_FIN = ["primitive", "intégrale", "calcul intégral", "analyse", "maths", "terminale", "spé maths",
            "bac", "lycée", "les maths des métiers", "EleveAI"]


def coach_url(micro, absolu=True):
    q = f"/coach/serie?classe={CLASSE}&matiere=maths&notion={NOTION}&microId={micro}&display=simple"
    return ("https://www.eleveai.fr" + q) if absolu else q


EP = [
    dict(
        k=1, slug="integrale-aire", micro="integrale_aire", fichier="integrale_aire", scene="IntegraleAireTerminale",
        ceinture="verte", lettres="CBC",
        titre="Combien d'eau une pompe envoie-t-elle en 6 heures ? — L'intégrale, une aire · Tle spé",
        situation="Inès est technicienne de l'eau. Elle met une pompe en route pour remplir un réservoir, mais le débit n'est pas constant : il monte jusqu'à 9 m³ par heure, puis redescend. Combien d'eau le réservoir a-t-il reçue en 6 heures ?",
        puces=[
            "à débit constant, le volume est l'aire d'un rectangle",
            "quand le débit varie : des tranches de plus en plus fines (35 ; 35,75 ; 35,94 m³…)",
            "l'intégrale de 0 à 6 de f(t) dt : l'aire sous la courbe d'une fonction continue et positive",
            "l'aire qui s'accumule a pour dérivée la fonction : A′(x) = f(x)",
            "le volume exact : F(6) − F(0) = 36 m³",
        ],
        chapitres=[
            ("01", "Une pompe et un réservoir : Inès, technicienne de l'eau"),
            ("02", "À débit constant : l'aire d'un rectangle"),
            ("03", "Question 1"),
            ("04", "Des tranches de plus en plus fines"),
            ("05", "L'intégrale : l'aire sous la courbe"),
            ("06", "Question 2"),
            ("07", "L'aire qui s'accumule"),
            ("08", "Une primitive"),
            ("09", "Question 3"),
            ("10", "Le volume exact : 36 m³"),
            ("11", "Ce que tu as appris"),
        ],
        tags=["aire sous la courbe", "intégrale d'une fonction positive", "débit", "volume", "eau",
              "technicienne de l'eau"],
        questions=[
            dict(cle="03", question="Une pompe débite 4 m³ par heure, de t = 1 à t = 6. Quel volume envoie-t-elle ?",
                 choix=["24 m³", "4 m³", "20 m³"], reponse=2,
                 explication="De 1 à 6, il s'écoule 5 heures : 4 × 5 = 20 m³. Le piège : multiplier par 6."),
            dict(cle="06", question="On trace une vitesse (en m par s) en fonction du temps (en s). L'aire sous la courbe est…",
                 choix=["une accélération", "une distance", "une vitesse"], reponse=1,
                 explication="Des mètres par seconde, fois des secondes : il reste des mètres. L'aire sous la vitesse, c'est la distance parcourue."),
            dict(cle="09", question="F est une primitive du débit f. Le volume exact reçu en 6 heures vaut…",
                 choix=["F(0) − F(6)", "F(6) + F(0)", "F(6) − F(0)"], reponse=2,
                 explication="L'aire accumulée entre 0 et 6, c'est la valeur à l'arrivée moins la valeur au départ."),
        ],
        centres=["nature-ecologie"],
    ),
    dict(
        k=2, slug="primitive-calculer", micro="primitive_calculer", fichier="primitive_calculer", scene="PrimitiveCalculerTerminale",
        ceinture="verte", lettres="BAC",
        titre="Comment remonter d'une vitesse à une hauteur ? — Trouver une primitive · Tle spé",
        situation="Malik est grutier. Sa grue lève une charge pendant 10 secondes, et l'ordinateur de bord lui donne la vitesse de levage : v(t) = 0,6t − 0,06t². Malik, lui, veut la hauteur de la charge.",
        puces=[
            "trouver une primitive, c'est dériver à l'envers",
            "la règle des puissances : l'exposant augmente de 1, et on divise par le nouvel exposant",
            "terme à terme : H(t) = 0,3t² − 0,02t³, et on vérifie toujours en dérivant",
            "les primitives diffèrent d'une constante : une condition de départ fixe la bonne (h(0) = 2)",
            "trois primitives à connaître : exp(x), exp(ax) ÷ a, et ln(x) pour 1/x sur ]0 ; +∞[",
            "x ln(x) − x est une primitive de ln(x) : on le vérifie en dérivant",
        ],
        chapitres=[
            ("01", "Une grue et une charge : Malik, grutier"),
            ("02", "De la vitesse à la hauteur"),
            ("03", "Lire le tableau des dérivées à l'envers"),
            ("04", "Question 1"),
            ("05", "Terme à terme"),
            ("06", "Attention à la constante"),
            ("07", "Question 2"),
            ("08", "Trois primitives à connaître"),
            ("09", "Une primitive du logarithme ?"),
            ("10", "Question 3"),
            ("11", "La hauteur de la charge : 12 m"),
            ("12", "Ce que tu as appris"),
        ],
        tags=["trouver une primitive", "tableau des primitives", "constante d'intégration", "condition initiale",
              "grue", "grutier", "vitesse"],
        questions=[
            dict(cle="04", question="Une primitive de x³ est…",
                 choix=["3x²", "x⁴ ÷ 4", "x⁴"], reponse=1,
                 explication="L'exposant passe de 3 à 4, et on divise par 4. A, c'est la dérivée ; C oublie de diviser."),
            dict(cle="07", question="f(x) = 2x. Quelle est la primitive F telle que F(1) = 5 ?",
                 choix=["x² + 4", "x² + 5", "2x + 3"], reponse=0,
                 explication="Les primitives sont x² + k. En 1 : 1 + k = 5, donc k = 4. C vaut bien 5 en 1, mais sa dérivée est 2, pas 2x."),
            dict(cle="10", question="Une primitive de exp(2x) est…",
                 choix=["2 exp(2x)", "exp(2x)", "exp(2x) ÷ 2"], reponse=2,
                 explication="Quand on dérive exp(2x), un 2 sort devant. Pour le compenser, on divise par 2."),
        ],
        centres=["construction"],
    ),
    dict(
        k=3, slug="integrale-calculer", micro="integrale_calculer", fichier="integrale_calculer", scene="IntegraleCalculerTerminale",
        ceinture="verte", lettres="CAB",
        titre="Combien d'énergie un toit solaire produit-il en une journée ? — Calculer une intégrale · Tle spé",
        situation="Lina est technicienne en énergies renouvelables. Elle suit les panneaux solaires posés sur le toit d'un gymnase : pendant 12 heures, la puissance vaut P(t) = 3t − 0,25t², en kilowatts. L'énergie de la journée, c'est l'aire sous cette courbe.",
        puces=[
            "trois gestes : une primitive F, les crochets avec les bornes, puis F(b) − F(a)",
            "un exemple : l'intégrale de 1 à 3 de 2x dx vaut 9 − 1 = 8",
            "le toit de Lina : F(12) − F(0) = 216 − 144 = 72 kWh",
            "le piège : la parenthèse de la borne du bas ; sous l'axe, l'aire compte en négatif",
            "la valeur moyenne : l'intégrale divisée par la longueur de l'intervalle (72 ÷ 12 = 6 kW)",
        ],
        chapitres=[
            ("01", "Un toit solaire : Lina, technicienne en énergies renouvelables"),
            ("02", "Calculer une intégrale : trois gestes"),
            ("03", "Un exemple"),
            ("04", "Question 1"),
            ("05", "L'énergie du toit : 72 kWh"),
            ("06", "Le piège : la borne du bas"),
            ("07", "Question 2"),
            ("08", "La valeur moyenne"),
            ("09", "Question 3"),
            ("10", "Ce que tu as appris"),
        ],
        tags=["calculer une intégrale", "F(b) − F(a)", "valeur moyenne", "énergie solaire", "panneaux solaires",
              "énergies renouvelables", "kilowattheure"],
        questions=[
            dict(cle="04", question="L'intégrale de 0 à 2 de 3x² dx vaut…",
                 choix=["12", "6", "8"], reponse=2,
                 explication="Une primitive de 3x² est x³ : 2³ − 0 = 8. A remplace x par 2 sans chercher de primitive."),
            dict(cle="07", question="L'intégrale de 1 à 2 de 2x dx vaut…",
                 choix=["3", "4", "5"], reponse=0,
                 explication="Le crochet de x² entre 1 et 2 donne 4 − 1 = 3. B oublie la borne du bas ; C ajoute au lieu de soustraire."),
            dict(cle="09", question="Sur [0 ; 4], l'intégrale de f vaut 20. Quelle est la valeur moyenne de f ?",
                 choix=["80", "5", "20"], reponse=1,
                 explication="On divise par la longueur de l'intervalle : 20 ÷ 4 = 5. A multiplie au lieu de diviser."),
        ],
        centres=["nature-ecologie"],
    ),
    dict(
        k=4, slug="integrale-regles", micro="integrale_proprietes", fichier="integrale_regles", scene="IntegraleReglesTerminale",
        ceinture="verte", lettres="BCA",
        titre="Peut-on encadrer une intégrale sans la calculer ? — Chasles, linéarité, positivité · Tle spé",
        situation="Hugo est plombier-chauffagiste. Il règle une chaudière et mesure le débit d'eau chaude : le volume qui sort, c'est l'intégrale du débit. Hugo n'a pas toujours de formule : il lui faut des règles pour calculer vite, et pour encadrer.",
        puces=[
            "la relation de Chasles : les aires se mettent bout à bout (6 L + 9 L = 15 L)",
            "la linéarité : on sépare les sommes et on sort les constantes",
            "le sens des bornes : les échanger change le signe ; de a à a, l'intégrale vaut 0",
            "positivité et ordre : si f ≤ g sur [a ; b], l'intégrale de f est inférieure à celle de g",
            "encadrer : si m ≤ f ≤ M, alors m(b − a) ≤ intégrale ≤ M(b − a)",
            "au bac : l'intégrale de 0 à 1 de exp(x²) est comprise entre 1 et e",
        ],
        chapitres=[
            ("01", "Une chaudière à régler : Hugo, plombier-chauffagiste"),
            ("02", "La relation de Chasles"),
            ("03", "La linéarité"),
            ("04", "Question 1"),
            ("05", "Attention au sens des bornes"),
            ("06", "Positivité et ordre"),
            ("07", "Question 2"),
            ("08", "Encadrer : deux rectangles"),
            ("09", "Au bac : encadrer sans calculer"),
            ("10", "Question 3"),
            ("11", "Ce que tu as appris"),
        ],
        tags=["relation de Chasles", "linéarité de l'intégrale", "positivité", "encadrer une intégrale",
              "majorer", "minorer", "plombier", "chauffagiste"],
        questions=[
            dict(cle="04", question="L'intégrale de f de 0 à 3 vaut 4, et celle de 3 à 7 vaut 6. Combien vaut l'intégrale de f de 0 à 7 ?",
                 choix=["2", "10", "24"], reponse=1,
                 explication="Par la relation de Chasles, on ajoute : 4 + 6 = 10."),
            dict(cle="07", question="Sur [0 ; 2], f(x) ≤ g(x). Que peut-on dire ?",
                 choix=["l'intégrale de f est plus grande que celle de g", "on ne peut rien dire",
                        "l'intégrale de f est plus petite que celle de g"], reponse=2,
                 explication="L'intégrale garde l'ordre : la courbe du dessous donne l'aire la plus petite."),
            dict(cle="10", question="Sur [1 ; 4], f(x) reste entre 2 et 3. L'intégrale de f de 1 à 4 est comprise…",
                 choix=["entre 6 et 9", "entre 2 et 3", "entre 8 et 12"], reponse=0,
                 explication="L'intervalle a pour longueur 3 : 2 × 3 = 6 et 3 × 3 = 9. B oublie la longueur ; C multiplie par 4 au lieu de 3."),
        ],
        centres=["construction"],
    ),
    dict(
        k=5, slug="integrale-par-parties", micro="integrale_ipp_calculer", fichier="integrale_par_parties", scene="IntegraleParPartiesTerminale",
        ceinture="bleue", lettres="BAC",
        titre="Comment intégrer un produit ? — L'intégration par parties · Tle spé",
        situation="Nadia est infirmière. Après une injection, la concentration du médicament dans le sang monte, puis redescend : c(t) = t × exp(−t). L'aire sous cette courbe mesure la dose reçue par le corps. Mais c'est un produit : aucune primitive du tableau ne convient.",
        puces=[
            "l'idée : la dérivée d'un produit, (uv)′ = u′v + uv′, que l'on intègre",
            "la formule : l'intégrale de u v′ vaut le crochet de u v, moins l'intégrale de u′ v",
            "bien choisir : u = x, parce que sa dérivée est toute simple ; v′ = exp(x), parce qu'on sait la primitiver",
            "l'intégrale de 0 à 1 de x exp(x) vaut e − (e − 1) = 1",
            "ln(x) s'écrit ln(x) × 1 : l'intégrale de 1 à e de ln(x) vaut 1, et on retrouve la primitive x ln(x) − x",
            "Nadia : entre 0 et 2 heures, 1 − 3 exp(−2), soit environ 0,59",
        ],
        chapitres=[
            ("01", "Une injection : Nadia, infirmière"),
            ("02", "L'idée : la dérivée d'un produit"),
            ("03", "La formule d'intégration par parties"),
            ("04", "Question 1"),
            ("05", "Tout se joue dans le choix de u et de v′"),
            ("06", "On applique la formule"),
            ("07", "Question 2"),
            ("08", "Intégrer le logarithme"),
            ("09", "Question 3"),
            ("10", "La dose de Nadia"),
            ("11", "Ce que tu as appris"),
        ],
        tags=["intégration par parties", "IPP", "choisir u et v'", "primitive de ln", "x exp(x)", "infirmière",
              "médicament", "santé"],
        questions=[
            dict(cle="04", question="Dans la formule d'intégration par parties, l'intégrale de u v′ est égale à…",
                 choix=["le crochet de u v, plus l'intégrale de u′ v", "le crochet de u v, moins l'intégrale de u′ v",
                        "le crochet de u′ v′"], reponse=1,
                 explication="Un crochet, puis un moins, puis la nouvelle intégrale."),
            dict(cle="07", question="Pour intégrer ln(x), on l'écrit ln(x) × 1. Que pose-t-on ?",
                 choix=["u = ln(x) et v′ = 1", "u = 1 et v′ = ln(x)", "u = x et v′ = ln(x)"], reponse=0,
                 explication="On ne connaît pas de primitive de ln(x) : il ne peut pas être v′. En revanche, sa dérivée est simple : 1/x."),
            dict(cle="09", question="Pour intégrer x sin(x), que pose-t-on ?",
                 choix=["u = sin(x) et v′ = x", "u = x sin(x) et v′ = 1", "u = x et v′ = sin(x)"], reponse=2,
                 explication="Comme avec l'exponentielle : on dérive le x, qui devient 1, et on primitive le sinus."),
        ],
        centres=["corps-sante"],
    ),
    dict(
        k=6, slug="integrale-defi", micro="integrale_defi", fichier="integrale_defi", scene="IntegraleDefiTerminale",
        ceinture="bleue", lettres="CAC",
        titre="Quelle surface de bois pour ce panneau ? — Toute la notion sur un exercice de bac · Tle spé",
        situation="Léa est charpentière. Elle découpe un panneau décoratif, large de 2 mètres, dont le bord supérieur suit la courbe de f(x) = (2 − x) exp(x). Quelle surface de bois lui faut-il ? Un exercice de bac, question par question.",
        puces=[
            "pourquoi l'intégrale est une aire : f est continue et positive sur [0 ; 2]",
            "vérifier une primitive : on dérive F(x) = (3 − x) exp(x), et on compare à f",
            "d'où vient cette primitive : une intégration par parties",
            "l'aire : F(2) − F(0) = e² − 3, soit environ 4,39 m²",
            "la valeur moyenne : (e² − 3) ÷ 2, environ 2,19 m",
            "le contrôle : le panneau tient dans un rectangle de 2 m sur e, donc l'aire ne dépasse pas 2e ≈ 5,44 m²",
            "la carte de toute la notion, en six cases",
        ],
        chapitres=[
            ("01", "Un panneau à découper : Léa, charpentière"),
            ("02", "Question 1 : pourquoi une aire ?"),
            ("03", "Vérifier une primitive"),
            ("04", "Question 2 : la dérivée de F"),
            ("05", "D'où vient cette primitive ?"),
            ("06", "L'aire : e² − 3"),
            ("07", "Question 3 : la valeur moyenne"),
            ("08", "Contrôler par un encadrement"),
            ("10", "Toute la notion en six cases"),
            ("11", "Ce que tu as appris"),
        ],
        tags=["exercice type bac", "aire sous la courbe", "vérifier une primitive", "valeur moyenne",
              "encadrement", "charpentière", "bois", "métier manuel"],
        questions=[
            dict(cle="02", question="Pourquoi l'intégrale de f entre 0 et 2 est-elle une aire ?",
                 choix=["parce que f est croissante", "parce que f est dérivable", "parce que f est continue et positive"], reponse=2,
                 explication="Entre 0 et 2, 2 − x est positif, et une exponentielle est toujours positive : leur produit aussi."),
            dict(cle="04", question="La dérivée de (3 − x) exp(x) est…",
                 choix=["(2 − x) exp(x)", "−exp(x)", "(3 − x) exp(x)"], reponse=0,
                 explication="On obtient −exp(x) + (3 − x) exp(x). On factorise : (2 − x) exp(x). C'est bien f."),
            dict(cle="07", question="La valeur moyenne de f entre 0 et 2 est…",
                 choix=["e² − 3", "2 (e² − 3)", "(e² − 3) ÷ 2"], reponse=2,
                 explication="On divise l'intégrale par la longueur de l'intervalle, qui vaut 2 : la hauteur moyenne du panneau est d'environ 2,19 m."),
        ],
        centres=["construction"],
    ),
]


def mmss(t):
    t = int(t)
    return f"{t // 60:02d}:{t % 60:02d}"


def dry_run(fichier, scene, journaux=None):
    if journaux:
        txt = (Path(journaux) / f"{fichier}.log").read_text(encoding="utf-8", errors="replace").replace("\r", "\n")
    else:
        env = dict(os.environ, PYTHONIOENCODING="utf-8", AUDIT="1", BORDS="1")
        r = subprocess.run([sys.executable, "-X", "utf8", "-m", "manim", "render", "--dry_run",
                            f"manim/scripts/terminale/{fichier}.py", scene],
                           cwd=RACINE, env=env, capture_output=True, encoding="utf-8", errors="replace")
        txt = (r.stdout + "\n" + r.stderr).replace("\r", "\n")
        if r.returncode != 0:
            raise SystemExit(f"⛔ dry run {fichier} en échec (code {r.returncode}) :\n{txt[-1500:]}")
    lignes = [l for l in txt.split("\n") if re.match(r"^(ECRAN|QUESTION|RETARD|AUDIT-AVANCE|AUDIT-ABSENT|BORD)", l)]
    if not lignes:
        raise SystemExit(f"⛔ dry run {fichier} : aucune ligne de contrôle")
    return "\n".join(lignes) + "\n"


def lire(log):
    ecrans = {m.group(1): float(m.group(2)) for m in re.finditer(r"^ECRAN (\w+)-\S+ t=([\d.]+)", log, re.M)}
    quest = {m.group(1): (m.group(2), m.group(3))   # le « t=mm:ss » écrit par la scène, tel quel
             for m in re.finditer(r"^QUESTION (\w+)-\S+ t=(\S+) \([\d.]+\)(?: reponse=(\d))?", log, re.M)}
    alertes = re.findall(r"^((?:RETARD|AUDIT-AVANCE|AUDIT-ABSENT|BORD).*)$", log, re.M)
    return ecrans, quest, alertes


def entree(ep, log):
    ecrans, quest, alertes = lire(log)
    if alertes:
        raise SystemExit(f"⛔ {ep['slug']} : alertes du dry run {alertes[:6]}")
    manque = [c for c, _ in ep["chapitres"] if c not in ecrans]
    if manque:
        raise SystemExit(f"⛔ {ep['slug']} : écrans absents du dry run : {manque}")
    chap = [["00:00", ep["chapitres"][0][1]]] + [[mmss(ecrans[c]), n] for c, n in ep["chapitres"][1:]]
    qs = []
    for i, q in enumerate(ep["questions"]):
        voix = "ABC".index(ep["lettres"][i])
        t, ecran = quest[q["cle"]]
        if ecran is None or not (q["reponse"] == voix == int(ecran)):
            raise SystemExit(f"⛔ {ep['slug']} Q{q['cle']} : lettres en désaccord (entrée {q['reponse']}, voix {voix}, écran {ecran})")
        qs.append({"t": t, "question": q["question"], "choix": q["choix"], "reponse": q["reponse"],
                   "explication": q["explication"]})
    base = f"{DOSSIER}/{ep['slug']}/eleveai-maths-terminale-{ep['slug']}"
    acc = (ep["situation"] + "\n\nDans cette vidéo :\n" + "\n".join("• " + p for p in ep["puces"])
           + "\n\n⏸ 3 questions-pauses : mets pause, et choisis !"
           + f"\n🥋 Ceinture {ep['ceinture']}."
           + "\n\nPour s'entraîner :"
           + f"\n• les exercices corrigés : {FICHE}"
           + f"\n• la série du coach sur cette compétence : {coach_url(ep['micro'])}"
           + f"\n• le simulateur « L'intégrale dans ta main » : {SIMULATEUR}"
           + f"\n\n📈 Épisode {ep['k']} sur {TOTAL} de la série Primitives et intégrales d'EleveAI (terminale, spécialité maths), "
           + "dans le fil « Les maths des métiers ».")
    e = {"id": f"terminale-{ep['slug']}", "notionId": NOTION, "microId": ep["micro"], "classe": CLASSE,
         "ceinture": ep["ceinture"], "serie": SERIE, "type": "longue", "fichier": base + ".mp4",
         "miniature": base + ".png", "titre": ep["titre"], "accroche": acc, "chapitres": chap,
         "tags": ep["tags"] + TAGS_FIN, "questions": qs, "centres": ep["centres"], "plus_tard": True}
    r2 = {"fichier": base + ".mp4", "poster": base + ".png", "vignette": base + ".vignette.webp",
          "titre": ep["titre"], "short": False, "youtube": None, "coach": coach_url(ep["micro"], False)}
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
    ts = [c[0] for c in e["chapitres"]]
    if ts != sorted(ts) or len(set(ts)) != len(ts):
        ennuis.append(f"chapitres pas croissants : {ts}")
    for q in e["questions"]:
        if len(set(q["choix"])) != 3:
            ennuis.append(f"choix en double : {q['choix']}")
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
    args = sys.argv[1:]
    ecrire = "--ecrire" in args
    journaux = args[args.index("--journaux") + 1] if "--journaux" in args else None
    filtres = [a for i, a in enumerate(args) if not a.startswith("--") and (i == 0 or args[i - 1] != "--journaux")]
    entrees, r2 = [], {}
    for ep in EP:
        if filtres and not any(f in ep["slug"] for f in filtres):
            continue
        e, r = entree(ep, dry_run(ep["fichier"], ep["scene"], journaux))
        entrees.append(e); r2[e["id"]] = r
    bloque = False
    for e in entrees:
        ennuis = controles(e)
        print(f"{'⛔' if ennuis else '✅'} {e['id']} ({len(e['titre'])} car.) : " + ", ".join(q["t"] for q in e["questions"]))
        for c in e["chapitres"]:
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
